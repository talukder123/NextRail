# NextRail --- System Design and Architecture

> **Document:** 02 --- System Design and Architecture\
> **Project:** NextRail\
> **Architecture Style:** MERN-based modular monolith with feature-based
> modules\
> **Frontend:** React.js\
> **Backend:** Node.js + Express.js\
> **Database:** MongoDB\
> **Payment Gateway:** SSLCommerz\
> **Document Status:** Proposed Design

------------------------------------------------------------------------

## 1. Purpose of This Document

This document defines the technical architecture of NextRail. It
describes the frontend, backend, modules, database, API design,
authentication, authorization, train management, booking, seat
reservation, and payment workflows.

The purpose is to provide a clear technical blueprint before
implementation begins.

Related documents:

-   `01_Project_Overview.md` --- project purpose, scope, goals, and
    stakeholders.
-   `03_SRS_and_Business_Logic.md` --- functional requirements,
    non-functional requirements, and business rules.
-   `04_Testing_and_RTM.md` --- test strategy, test cases, and
    Requirements Traceability Matrix.
-   `05_Final_Documentation.md` --- final project documentation and
    delivery details.

## 2. Architecture Overview

NextRail will use a **modular monolithic architecture**. The frontend
and backend will be separate applications, while the backend will run as
one Express.js application divided into independent feature modules.

Each backend module will contain four main layers:

1.  **Route** --- defines API endpoints and connects them to
    controllers.
2.  **Controller** --- handles HTTP requests and responses.
3.  **Service** --- contains business logic and coordinates operations.
4.  **Model** --- defines and manages the module's MongoDB data
    structure.

The frontend will also be organized by feature. Each frontend module
will keep its related components, hooks, API services, and validation
logic together.

This approach provides clear separation of responsibilities without
introducing the deployment and communication complexity of
microservices.

### 2.1 High-Level Architecture

``` mermaid
flowchart TB
    USER[Passenger / Operator / Admin]

    subgraph FRONTEND["Frontend — React.js"]
        PAGES[Pages and Layouts]
        FEATURES[Feature Modules]
        API[Shared API Client]
    end

    subgraph BACKEND["Backend — Node.js + Express.js"]
        ROUTES[Module Routes]
        MIDDLEWARE[Authentication / Authorization / Validation]
        CONTROLLERS[Module Controllers]
        SERVICES[Module Services]
        MODELS[Module Models]
    end

    DB[(MongoDB)]
    SSL[SSLCommerz]

    USER --> PAGES
    PAGES --> FEATURES
    FEATURES --> API
    API --> ROUTES
    ROUTES --> MIDDLEWARE
    MIDDLEWARE --> CONTROLLERS
    CONTROLLERS --> SERVICES
    SERVICES --> MODELS
    MODELS <--> DB
    SERVICES <--> SSL
    SSL -. Payment notification / callback .-> ROUTES
```

### 2.2 Main Architectural Layers

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Presentation            React.js                Pages, components,
                                                  forms, dashboards, and
                                                  user interaction

  API routing             Express Router          Defines HTTP endpoints
                                                  and middleware chains

  Controller              Node.js                 Reads request data,
                                                  calls services, and
                                                  returns responses

  Business logic          Node.js services        Applies application
                                                  rules and coordinates
                                                  operations

  Data access             MongoDB models          Defines schemas and
                                                  performs database
                                                  operations

  Authentication          JWT                     Identifies
                                                  authenticated users

  Authorization           Express middleware      Enforces role and
                                                  resource permissions

  Payment                 SSLCommerz              Processes online
                                                  payments through a
                                                  verified server-side
                                                  flow
  -----------------------------------------------------------------------

### 2.3 Architecture Principles

1.  Organize code by business feature/module.
2.  Keep route handlers focused on endpoint definitions and middleware.
3.  Keep controllers focused on HTTP request and response handling.
4.  Place business rules in services, not in route files or React
    components.
5.  Keep database schema and database access inside the appropriate
    models.
6.  Validate input on the backend even if the frontend also validates
    it.
7.  Enforce authorization on every protected backend operation.
8.  Never trust client-supplied roles, fares, booking ownership, or
    payment status.
9.  Keep secrets in environment variables.
10. Use consistent response and error formats across modules.

## 3. User Roles and Authorization

NextRail will have three user roles:

-   `passenger`
-   `operator`
-   `admin`

### 3.1 Permission Matrix

  Capability                   Passenger   Operator   Admin
  --------------------------- ----------- ---------- -------
  Search and view trains          Yes        Yes       Yes
  Create own booking              Yes         No       No
  View own bookings               Yes         No       No
  Pay for own booking             Yes         No       No
  Add train                       No         Yes       No
  Edit train                      No         Yes       No
  Delete/deactivate train         No         Yes       No
  View/manage user accounts       No          No       Yes
  Change user roles               No          No       Yes

**Confirmed project rule:** Operators manage train records. Only Admins
can change user roles. Passengers can create and manage their own
bookings and payments.

The following details must be finalized in the requirements document
before implementation: whether an Operator can edit or delete trains
created by another Operator, and which role manages stations, routes,
and schedules.

### 3.2 Authorization Flow

``` mermaid
flowchart TD
    A[Client sends API request] --> B{Valid authentication token?}
    B -->|No| C[401 Unauthorized]
    B -->|Yes| D[Identify user and trusted role]
    D --> E{Role allowed?}
    E -->|No| F[403 Forbidden]
    E -->|Yes| G{Resource ownership required?}
    G -->|Yes| H[Verify ownership]
    G -->|No| I[Execute service]
    H -->|Invalid| J[403 Forbidden]
    H -->|Valid| I
    I --> K[Return response]
```

### 3.3 Authorization Rules

-   Public registration must assign the `passenger` role by default.
-   Users must not be allowed to select `operator` or `admin` during
    public registration.
-   The backend must verify the JWT signature and relevant claims.
-   The backend must obtain the current role from a trusted source or
    use a suitable token refresh/revocation strategy.
-   Only an Admin can change a user's role.
-   Only an Operator can perform train create, update, and
    delete/deactivate operations.
-   A Passenger can access only their own booking and payment records.
-   Role checks do not replace resource ownership checks.
-   Frontend route protection is for user experience only; backend
    authorization is mandatory.

### 3.4 Shared Backend Middleware

  -----------------------------------------------------------------------
  Middleware                          Responsibility
  ----------------------------------- -----------------------------------
  `authenticate`                      Verify token and attach
                                      authenticated user information to
                                      the request

  `authorizeRoles(...roles)`          Allow only specified roles

  `validateRequest`                   Validate request body, parameters,
                                      and query values

  `checkBookingOwner`                 Ensure a Passenger accesses their
                                      own booking

  `errorHandler`                      Convert errors into consistent API
                                      responses

  `notFoundHandler`                   Handle unknown API routes
  -----------------------------------------------------------------------

Example:

``` js
router.post(
  "/",
  authenticate,
  authorizeRoles("operator"),
  validateCreateTrain,
  trainController.createTrain
);
```

## 4. Frontend Architecture --- Feature-Based Modules

The frontend will use a feature-based structure. Each feature module
contains the code directly related to that feature.

### 4.1 Proposed Frontend Folder Structure

``` text
client/
├── public/
├── src/
│   ├── app/
│   │   ├── routes/
│   │   ├── layouts/
│   │   └── providers/
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── validations/
│   │   │
│   │   ├── trains/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── validations/
│   │   │
│   │   ├── stations/
│   │   ├── routes/
│   │   ├── schedules/
│   │   ├── bookings/
│   │   ├── seats/
│   │   ├── payments/
│   │   └── users/
│   │
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   │   └── apiClient.js
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
└── package.json
```

For smaller modules, folders such as `hooks/` or `validations/` may be
added when needed. Do not create empty files just to match the example
structure.

### 4.2 Frontend Module Responsibilities

  -----------------------------------------------------------------------
  Frontend area                       Responsibility
  ----------------------------------- -----------------------------------
  `auth`                              Registration, login, logout, and
                                      authentication state

  `trains`                            Train search, train details, and
                                      Operator train management screens

  `stations`                          Station selection and station
                                      information

  `routes`                            Route information and ordered
                                      station display

  `schedules`                         Journey date, departure, arrival,
                                      and schedule display

  `bookings`                          Booking form, booking history, and
                                      booking details

  `seats`                             Seat selection and availability
                                      display

  `payments`                          Checkout initiation and payment
                                      result screens

  `users`                             Admin user list, user details, and
                                      role management
  -----------------------------------------------------------------------

### 4.3 Frontend Layer Responsibilities

  -----------------------------------------------------------------------
  Frontend layer                      Responsibility
  ----------------------------------- -----------------------------------
  `components/`                       Reusable UI elements used by a
                                      feature or across the application

  `hooks/`                            Reusable React hooks and
                                      feature-specific state logic

  `services/`                         Functions that call backend API
                                      endpoints

  `validations/`                      Client-side form validation schemas
                                      and rules

  `app/routes/`                       Route definitions and route-level
                                      protection

  `app/layouts/`                      Shared page layouts for public and
                                      role-based areas

  `lib/`                              Configured libraries and
                                      integrations

  `utils/`                            Small reusable helper functions
  -----------------------------------------------------------------------

### 4.4 Frontend Route Areas

The exact URL paths may be adjusted during implementation. A proposed
route grouping is:

  -----------------------------------------------------------------------
  Area                    Example pages           Access
  ----------------------- ----------------------- -----------------------
  Public                  Home, train search,     Public
                          train details           

  Authentication          Sign in, sign up        Guest

  Passenger               My bookings, booking    Passenger
                          details, checkout,      
                          profile                 

  Operator                Operator dashboard,     Operator
                          manage trains, add/edit 
                          train                   

  Admin                   Admin dashboard, users, Admin
                          change user role        
  -----------------------------------------------------------------------

### 4.5 Frontend Request Flow

1.  A user interacts with a page or feature component.
2.  The component calls a function from its module's `services/` folder.
3.  The feature service uses the shared API client.
4.  The API client sends the request to the Express backend.
5.  The frontend handles the response and updates the UI.
6.  Loading, success, empty, and error states are displayed
    appropriately.

The frontend must not calculate authoritative fares, decide final seat
availability, or mark payments as successful.

## 5. Backend Architecture --- Module-Based Structure

The backend will be a modular monolith. Every business feature will have
its own module inside `src/modules/`.

### 5.1 Proposed Backend Folder Structure

``` text
server/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── env.js
│   │   └── sslcommerz.js
│   │
│   ├── middleware/
│   │   ├── authenticate.js
│   │   ├── authorizeRoles.js
│   │   ├── validateRequest.js
│   │   ├── notFoundHandler.js
│   │   └── errorHandler.js
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.route.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.model.js
│   │   │
│   │   ├── users/
│   │   │   ├── user.route.js
│   │   │   ├── user.controller.js
│   │   │   ├── user.service.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── trains/
│   │   │   ├── train.route.js
│   │   │   ├── train.controller.js
│   │   │   ├── train.service.js
│   │   │   └── train.model.js
│   │   │
│   │   ├── stations/
│   │   │   ├── station.route.js
│   │   │   ├── station.controller.js
│   │   │   ├── station.service.js
│   │   │   └── station.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── railwayRoute.route.js
│   │   │   ├── railwayRoute.controller.js
│   │   │   ├── railwayRoute.service.js
│   │   │   └── railwayRoute.model.js
│   │   │
│   │   ├── schedules/
│   │   │   ├── schedule.route.js
│   │   │   ├── schedule.controller.js
│   │   │   ├── schedule.service.js
│   │   │   └── schedule.model.js
│   │   │
│   │   ├── bookings/
│   │   │   ├── booking.route.js
│   │   │   ├── booking.controller.js
│   │   │   ├── booking.service.js
│   │   │   └── booking.model.js
│   │   │
│   │   ├── seats/
│   │   │   ├── seat.route.js
│   │   │   ├── seat.controller.js
│   │   │   ├── seat.service.js
│   │   │   └── seat.model.js
│   │   │
│   │   └── payments/
│   │       ├── payment.route.js
│   │       ├── payment.controller.js
│   │       ├── payment.service.js
│   │       └── payment.model.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── generateReference.js
│   │
│   ├── app.js
│   └── server.js
├── .env.example
└── package.json
```

**Naming note:** The `routes/` business module represents railway routes
between stations. Its files use the `railwayRoute` prefix to avoid
confusion with Express API route files.

### 5.2 The Four Core Files in Every Backend Module

  -----------------------------------------------------------------------
  File                    Responsibility          Should contain
  ----------------------- ----------------------- -----------------------
  `*.route.js`            API endpoint            Express Router, HTTP
                          definitions             methods, middleware,
                                                  controller references

  `*.controller.js`       HTTP request/response   Read params/body/query,
                          handling                call service, send
                                                  response

  `*.service.js`          Business logic          Validation of business
                                                  rules, calculations,
                                                  workflows, model calls

  `*.model.js`            Database model          MongoDB schema/model
                                                  and data structure
  -----------------------------------------------------------------------

#### A. Route

The route file defines the endpoint and the middleware sequence. It
should not contain business logic or direct database queries.

``` js
import { Router } from "express";
import { trainController } from "./train.controller.js";
import { authenticate } from "../../middleware/authenticate.js";
import { authorizeRoles } from "../../middleware/authorizeRoles.js";

const router = Router();

router.get("/", trainController.getTrains);

router.post(
  "/",
  authenticate,
  authorizeRoles("operator"),
  trainController.createTrain
);

export default router;
```

#### B. Controller

The controller receives the HTTP request, calls the appropriate service
function, and returns an HTTP response.

``` js
import { trainService } from "./train.service.js";

const getTrains = async (req, res, next) => {
  try {
    const result = await trainService.getTrains(req.query);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

const createTrain = async (req, res, next) => {
  try {
    const result = await trainService.createTrain(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      message: "Train created successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const trainController = {
  getTrains,
  createTrain
};
```

#### C. Service

The service contains the actual business logic. It can call one or more
models and coordinate operations.

``` js
import { Train } from "./train.model.js";
import { ApiError } from "../../utils/ApiError.js";

const getTrains = async (filters) => {
  // Apply validated filters and retrieve matching trains.
  return Train.find(filters);
};

const createTrain = async (payload, operatorId) => {
  // Apply business rules and persist the train.
  if (!payload.trainName) {
    throw new ApiError(400, "Train name is required");
  }

  return Train.create({
    ...payload,
    createdBy: operatorId
  });
};

export const trainService = {
  getTrains,
  createTrain
};
```

This is an illustrative pattern. Actual validation, allowed fields, and
model methods will be implemented according to the final requirements.

#### D. Model

The model defines the data structure and database-level schema rules.

``` js
import mongoose from "mongoose";

const trainSchema = new mongoose.Schema(
  {
    trainName: {
      type: String,
      required: true,
      trim: true
    },
    trainNumber: {
      type: String,
      trim: true
    },
    routeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RailwayRoute",
      required: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    }
  },
  { timestamps: true }
);

export const Train = mongoose.model("Train", trainSchema);
```

The project will use one consistent database access approach. This
example assumes Mongoose; the final choice must be confirmed before
implementation.

### 5.3 Backend Module Responsibilities

  -----------------------------------------------------------------------
  Module                              Main responsibility
  ----------------------------------- -----------------------------------
  `auth`                              Registration, login,
                                      logout/token-related operations

  `users`                             User information and Admin-only
                                      role changes

  `trains`                            Train information and
                                      Operator-managed train records

  `stations`                          Railway station information

  `routes`                            Ordered stations and railway route
                                      definitions

  `schedules`                         Dated train journeys, departure,
                                      and arrival information

  `bookings`                          Booking creation, passenger
                                      ownership, and booking status

  `seats`                             Seat inventory, seat selection, and
                                      reservation conflict prevention

  `payments`                          SSLCommerz checkout session,
                                      validation, and payment records
  -----------------------------------------------------------------------

### 5.4 Backend Request Lifecycle

``` mermaid
flowchart TD
    A[HTTP Request] --> B[Express App]
    B --> C[Module Route]
    C --> D[Authentication Middleware]
    D --> E[Role / Ownership Middleware]
    E --> F[Request Validation]
    F --> G[Controller]
    G --> H[Service]
    H --> I[Model]
    I <--> J[(MongoDB)]
    H --> K[Controller Response]
    K --> L[Client]
    D -. Error .-> M[Central Error Handler]
    E -. Error .-> M
    F -. Error .-> M
    G -. Error .-> M
    H -. Error .-> M
```

### 5.5 Responsibilities by Layer --- Important Rules

-   Routes must not contain MongoDB queries.
-   Controllers should not implement complex business rules.
-   Services should not depend on Express `req` or `res` objects.
-   Models should define persistence structure, not HTTP behavior.
-   Shared middleware should be reusable across modules.
-   A module may call another module's service when required, but
    circular dependencies should be avoided.
-   Keep modules independent where practical; communicate through clear
    service functions.

## 6. Database Design

MongoDB will store user accounts, trains, stations, railway routes,
schedules, seats, bookings, seat reservations, and payment records.

### 6.1 Proposed Collections

  Collection           Purpose
  -------------------- ---------------------------------------------
  `users`              Passenger, Operator, and Admin accounts
  `trains`             Train identity and general information
  `stations`           Railway station records
  `routes`             Ordered station stops along a railway route
  `schedules`          Dated train journeys or runs
  `seats`              Seat definitions and seat classes
  `bookings`           Passenger booking records
  `seatReservations`   Seat allocation for journey segments
  `payments`           SSLCommerz transaction records

### 6.2 Relationship Overview

``` mermaid
erDiagram
    USER ||--o{ BOOKING : creates
    USER ||--o{ TRAIN : manages
    TRAIN }o--|| ROUTE : follows
    ROUTE ||--o{ SCHEDULE : has
    STATION ||--o{ ROUTE : included_in
    TRAIN ||--o{ SEAT : contains
    SCHEDULE ||--o{ BOOKING : receives
    BOOKING ||--o{ SEAT_RESERVATION : reserves
    BOOKING ||--o{ PAYMENT : has
```

The diagram is conceptual. Exact embedding versus referencing decisions
will be finalized with the MongoDB schemas.

### 6.3 Proposed Main Fields

#### A. `users`

  Field            Type       Description
  ---------------- ---------- -------------------------------------
  `_id`            ObjectId   Unique user ID
  `name`           String     User's full name
  `email`          String     Unique email address
  `passwordHash`   String     Securely hashed password
  `role`           String     `passenger`, `operator`, or `admin`
  `createdAt`      Date       Account creation time
  `updatedAt`      Date       Last update time

Passwords must never be stored as plain text. Role changes must be
performed only through the Admin-authorized role-management operation.

#### B. `trains`

  Field           Type       Description
  --------------- ---------- --------------------------------------
  `_id`           ObjectId   Unique train ID
  `trainName`     String     Train display name
  `trainNumber`   String     Official train number, when verified
  `trainType`     String     Intercity or another supported type
  `routeId`       ObjectId   Reference to a railway route
  `seatClasses`   Array      Supported seat classes
  `createdBy`     ObjectId   Operator who created the record
  `status`        String     `active` or `inactive`
  `createdAt`     Date       Creation time
  `updatedAt`     Date       Last update time

#### C. `stations`

  Field           Type       Description
  --------------- ---------- -----------------------------------
  `_id`           ObjectId   Unique station ID
  `stationName`   String     Station name
  `stationCode`   String     Unique station code, if available
  `division`      String     Administrative division
  `isActive`      Boolean    Whether the station is available

#### D. `routes`

  Field         Type       Description
  ------------- ---------- ----------------------------
  `_id`         ObjectId   Unique route ID
  `routeName`   String     Route display name
  `stops`       Array      Ordered station references
  `createdAt`   Date       Creation time
  `updatedAt`   Date       Last update time

Each stop should have a station reference and a sequence number.
Sequence numbers determine journey order.

#### E. `schedules`

  Field             Type          Description
  ----------------- ------------- ---------------------------------------------
  `_id`             ObjectId      Unique schedule ID
  `trainId`         ObjectId      Reference to train
  `journeyDate`     Date          Date of journey
  `departureTime`   Date/String   Departure time
  `arrivalTime`     Date/String   Arrival time
  `status`          String        Scheduled, delayed, cancelled, or completed

The final date/time representation and timezone policy must be defined
consistently.

#### F. `seats`

  Field          Type       Description
  -------------- ---------- --------------------
  `_id`          ObjectId   Unique seat ID
  `trainId`      ObjectId   Reference to train
  `coach`        String     Coach identifier
  `seatNumber`   String     Seat label
  `seatClass`    String     Seat class

#### G. `bookings`

  Field                Type       Description
  -------------------- ---------- -------------------------------------------
  `_id`                ObjectId   Unique booking ID
  `bookingReference`   String     Human-readable unique reference
  `passengerId`        ObjectId   Booking owner
  `scheduleId`         ObjectId   Selected train schedule
  `fromStationId`      ObjectId   Boarding station
  `toStationId`        ObjectId   Destination station
  `seatIds`            Array      Selected seats
  `totalFare`          Number     Server-calculated fare
  `bookingStatus`      String     Pending, confirmed, cancelled, or expired
  `paymentStatus`      String     Unpaid, paid, or failed
  `createdAt`          Date       Booking creation time

#### H. `seatReservations`

  Field            Type       Description
  ---------------- ---------- ------------------------------------------
  `_id`            ObjectId   Unique reservation ID
  `scheduleId`     ObjectId   Journey schedule
  `seatId`         ObjectId   Reserved seat
  `bookingId`      ObjectId   Related booking
  `fromSequence`   Number     Boarding stop sequence
  `toSequence`     Number     Destination stop sequence
  `status`         String     Held, confirmed, or released
  `expiresAt`      Date       Temporary hold expiration, if applicable

#### I. `payments`

  Field                     Type       Description
  ------------------------- ---------- -------------------------------------
  `_id`                     ObjectId   Unique payment ID
  `bookingId`               ObjectId   Related booking
  `passengerId`             ObjectId   Payment owner
  `transactionId`           String     Unique internal transaction ID
  `providerTransactionId`   String     SSLCommerz transaction reference
  `amount`                  Number     Expected payment amount
  `currency`                String     Currency, expected to be BDT
  `status`                  String     Pending, paid, failed, or cancelled
  `createdAt`               Date       Payment initiation time
  `updatedAt`               Date       Last payment update

These are proposed fields, not final schemas. The SRS and implementation
will define required fields, validation, indexes, and status
transitions.

### 6.4 Data Integrity and Indexes

Recommended indexes include:

-   Unique index on `users.email`.
-   Unique index on `bookings.bookingReference`.
-   Unique index on `payments.transactionId`.
-   Appropriate indexes for train number, station code, schedule date,
    and train references.
-   Indexes on booking owner and payment owner for efficient personal
    history queries.
-   Indexes that support seat reservation conflict checks.

Use MongoDB transactions when an operation must update multiple
documents atomically. Transactions require a MongoDB deployment that
supports them, such as a replica set or sharded cluster.

## 7. API Design

All backend endpoints will use a versioned base path:

``` text
/api/v1
```

Responses should use a consistent structure.

Example success response:

``` json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

Example error response:

``` json
{
  "success": false,
  "message": "The requested resource was not found",
  "errorCode": "RESOURCE_NOT_FOUND"
}
```

### 7.1 Proposed API Endpoints

The following endpoints are a starting design. Final request fields and
response schemas will be specified during implementation.

#### Authentication

  ------------------------------------------------------------------------
  Method            Endpoint           Access            Purpose
  ----------------- ------------------ ----------------- -----------------
  POST              `/auth/register`   Public            Register
                                                         Passenger

  POST              `/auth/login`      Public            Authenticate user

  POST              `/auth/logout`     Authenticated     End the current
                                                         authentication
                                                         session/token
                                                         flow

  GET               `/auth/me`         Authenticated     Get current user
  ------------------------------------------------------------------------

#### Users

  Method   Endpoint                      Access          Purpose
  -------- ----------------------------- --------------- -------------------------------
  GET      `/admin/users`                Admin           List users
  GET      `/admin/users/:userId`        Admin           View user details
  PATCH    `/admin/users/:userId/role`   Admin           Change user role
  GET      `/users/me`                   Authenticated   View own profile
  PATCH    `/users/me`                   Authenticated   Update allowed profile fields

Ordinary profile updates must not accept a `role` field.

#### Trains

  --------------------------------------------------------------------------
  Method            Endpoint             Access            Purpose
  ----------------- -------------------- ----------------- -----------------
  GET               `/trains`            Public            Search/list
                                                           trains

  GET               `/trains/:trainId`   Public            View train
                                                           details

  POST              `/trains`            Operator          Add train

  PATCH             `/trains/:trainId`   Operator          Edit train

  DELETE            `/trains/:trainId`   Operator          Delete or
                                                           deactivate train
                                                           according to
                                                           policy
  --------------------------------------------------------------------------

#### Stations, Routes, and Schedules

  Method   Endpoint                   Access   Purpose
  -------- -------------------------- -------- -----------------------
  GET      `/stations`                Public   List/search stations
  GET      `/stations/:stationId`     Public   View station
  GET      `/routes`                  Public   List railway routes
  GET      `/routes/:routeId`         Public   View route and stops
  GET      `/schedules`               Public   Search schedules
  GET      `/schedules/:scheduleId`   Public   View schedule details

Create/update permissions for stations, routes, and schedules are not
finalized yet and must be agreed before implementation.

#### Bookings and Seats

  --------------------------------------------------------------------------------------
  Method            Endpoint                         Access            Purpose
  ----------------- -------------------------------- ----------------- -----------------
  POST              `/bookings`                      Passenger         Create own
                                                                       booking

  GET               `/bookings/me`                   Passenger         View own bookings

  GET               `/bookings/:bookingId`           Passenger owner   View own booking
                                                                       details

  POST              `/bookings/:bookingId/cancel`    Passenger owner   Request
                                                                       cancellation,
                                                                       subject to policy

  GET               `/schedules/:scheduleId/seats`   Public            View seat
                                                                       availability
  --------------------------------------------------------------------------------------

#### Payments

  ------------------------------------------------------------------------------
  Method            Endpoint                 Access            Purpose
  ----------------- ------------------------ ----------------- -----------------
  POST              `/payments/initiate`     Passenger owner   Initiate checkout

  POST              `/payments/success`      Provider callback Process success
                                                               return and
                                                               validate

  POST              `/payments/fail`         Provider callback Process failure
                                                               return

  POST              `/payments/cancel`       Provider callback Process
                                                               cancellation
                                                               return

  POST              `/payments/ipn`          Provider          Process
                                             notification      SSLCommerz IPN

  GET               `/payments/:paymentId`   Payment owner     View own payment
                                                               status
  ------------------------------------------------------------------------------

Provider callback and IPN endpoints require provider-side validation.
They must not be treated as trusted simply because a request reaches the
endpoint.

## 8. Train Search and Schedule Workflow

A Passenger should be able to search for trains using journey
information such as:

-   Origin station.
-   Destination station.
-   Journey date.
-   Passenger count or required seat count, if supported.

The backend should:

1.  Validate the origin and destination.
2.  Ensure both stations belong to the selected route.
3.  Ensure the origin occurs before the destination.
4.  Find active trains and matching schedules.
5.  Calculate or retrieve availability for the requested journey
    segment.
6.  Return matching results with schedule and fare information.

The frontend displays the results but must not independently determine
authoritative seat availability or fare.

## 9. Booking and Seat Reservation Workflow

### 9.1 Proposed Booking Flow

``` mermaid
sequenceDiagram
    participant P as Passenger
    participant FE as React Frontend
    participant API as Express API
    participant BS as Booking Service
    participant DB as MongoDB

    P->>FE: Select train, journey segment, and seats
    FE->>API: POST /api/v1/bookings
    API->>API: Authenticate and authorize Passenger
    API->>BS: Create booking request
    BS->>DB: Validate schedule, fare, and seat availability
    DB-->>BS: Availability result
    BS->>DB: Create booking and temporary seat holds
    DB-->>BS: Booking created
    BS-->>API: Booking result
    API-->>FE: Booking details and payment status
    FE-->>P: Show booking summary and checkout option
```

### 9.2 Booking Validation

The backend must verify:

-   The schedule exists and is open for booking.
-   The selected train is active.
-   The origin and destination are valid stops on the route.
-   The origin stop occurs before the destination stop.
-   The selected seats belong to the train and selected class.
-   The selected seats are available for the requested segment.
-   The Passenger is authenticated.
-   The fare is calculated by the backend.
-   The booking request follows booking limits and business rules.

### 9.3 Journey-Segment Seat Conflict

A seat can be booked by different passengers on non-overlapping journey
segments. Therefore, checking only whether a seat is generally booked is
not sufficient.

Represent a journey segment as:

``` text
[fromSequence, toSequence)
```

Two reservations overlap when:

``` text
A.fromSequence < B.toSequence
AND
B.fromSequence < A.toSequence
```

For the same schedule and seat, a reservation conflict exists when the
segments overlap and the existing reservation is held or confirmed.

### 9.4 Temporary Seat Holds

A temporary hold can prevent two passengers from attempting to pay for
the same seat simultaneously.

Proposed behavior:

1.  Passenger selects seats and submits a booking.
2.  Backend checks availability.
3.  Backend creates a temporary hold with an expiration time.
4.  Passenger proceeds to payment.
5.  Verified successful payment converts the hold into a confirmed
    reservation.
6.  Failed, cancelled, or expired checkout releases the hold according
    to the approved policy.

The hold duration and expiry mechanism must be finalized in the SRS.

### 9.5 Concurrency and Duplicate Prevention

The backend must handle simultaneous booking requests safely. Use an
appropriate atomic reservation strategy and database transactions where
required. A simple frontend availability check is not sufficient to
prevent double booking.

## 10. SSLCommerz Payment Architecture

All payment credentials and verification operations must remain on the
backend.

### 10.1 Proposed Payment Flow

``` mermaid
sequenceDiagram
    participant P as Passenger
    participant FE as Frontend
    participant API as Express Backend
    participant PS as Payment Service
    participant DB as MongoDB
    participant SSL as SSLCommerz

    P->>FE: Select Pay
    FE->>API: POST /api/v1/payments/initiate
    API->>PS: Validate booking ownership and amount
    PS->>DB: Read booking and create pending transaction
    DB-->>PS: Transaction created
    PS->>SSL: Create payment session
    SSL-->>PS: Checkout URL
    PS-->>FE: Return checkout URL
    FE->>SSL: Redirect Passenger to checkout
    P->>SSL: Complete payment
    SSL-->>API: Return callback / IPN
    API->>PS: Validate transaction with SSLCommerz
    PS->>DB: Verify amount, currency, and transaction identity
    PS->>DB: Update payment and booking status
    DB-->>PS: Updated records
    PS-->>API: Verified result
    API-->>FE: Payment result/status
```

### 10.2 Payment Rules

-   The Passenger must be authenticated.
-   The booking must belong to the Passenger.
-   The booking must be eligible for payment.
-   The backend calculates the payable amount.
-   The backend creates a unique internal transaction ID.
-   SSLCommerz credentials must never be exposed to the browser.
-   A browser redirect alone must never mark a payment as successful.
-   The backend must validate the transaction with SSLCommerz using the
    supported validation mechanism.
-   The backend must compare transaction identity, amount, and currency
    with the expected record.
-   Payment updates must be idempotent; repeated callbacks must not
    create duplicate successful payments.
-   The booking should become paid/confirmed only after successful
    server-side verification.
-   Failed, cancelled, and expired transactions must follow defined
    status transitions.

### 10.3 Suggested Payment Statuses

  Payment status   Meaning
  ---------------- -------------------------------------------------
  `pending`        Payment initiated; verification is not complete
  `paid`           Payment successfully verified by the backend
  `failed`         Payment failed validation or provider result
  `cancelled`      Checkout was cancelled
  `expired`        Payment session or temporary hold expired

The final status model may be simplified, but every transition must be
explicit.

## 11. Authentication and Token Handling

The authentication module is responsible for registering and
authenticating users.

Proposed flow:

1.  User submits registration or login details.
2.  Backend validates the submitted data.
3.  Passwords are hashed using a suitable password-hashing algorithm.
4.  Backend verifies credentials during login.
5.  Backend issues an authentication token or establishes the selected
    secure authentication mechanism.
6.  Protected API requests include the token using the agreed transport
    method.
7.  Authentication middleware verifies the token and identifies the
    user.
8.  Authorization middleware checks role and resource permissions.

JWT verification should validate the signature, expiration, and relevant
claims. Role changes should take effect promptly; avoid relying on a
long-lived token role claim without a strategy for refreshing or
revoking outdated privileges.

The token storage and refresh strategy must be selected before
implementation. Prefer a secure approach that reduces exposure to
cross-site scripting and cross-site request forgery risks.

## 12. Error Handling and API Security

### 12.1 HTTP Status Codes

  Status   Usage
  -------- -----------------------------------------------------------
  `200`    Successful request
  `201`    Resource created
  `400`    Invalid request data
  `401`    Missing or invalid authentication
  `403`    Authenticated but not permitted
  `404`    Resource not found
  `409`    Business conflict, such as seat unavailable
  `422`    Semantically invalid input, if used by the API convention
  `500`    Unexpected server error

### 12.2 Security Requirements

-   Hash passwords using a suitable password-hashing algorithm.
-   Validate and sanitize user input.
-   Use HTTPS in production.
-   Configure CORS for trusted frontend origins.
-   Apply rate limiting to sensitive endpoints such as login and payment
    initiation.
-   Never expose database credentials, JWT secrets, or SSLCommerz
    secrets.
-   Never return password hashes or private payment metadata.
-   Verify user ownership for personal bookings and payments.
-   Enforce roles on the backend.
-   Protect payment callbacks with provider validation.
-   Use safe logging and avoid logging secrets or sensitive personal
    data.
-   Keep dependencies updated and remove unused packages.

## 13. Frontend--Backend Integration

The frontend and backend will communicate through JSON-based REST APIs.
Production communication must use HTTPS.

### 13.1 Responsibility Matrix

  -----------------------------------------------------------------------
  Concern                 Frontend                Backend
  ----------------------- ----------------------- -----------------------
  Form validation         User-friendly early     Authoritative
                          validation              validation

  Authentication          Submit credentials and  Verify credentials and
                          maintain UI state       tokens

  Role access             Hide unavailable UI and Enforce role
                          protect routes          permissions

  Train search            Collect filters and     Search trains, routes,
                          render results          and schedules

  Train management        Display Operator forms  Validate and persist
                          and lists               train changes

  Booking                 Collect journey and     Validate booking and
                          seat selection          reserve seats

  Fare                    Display returned fare   Calculate authoritative
                                                  fare

  Payment                 Start checkout and      Create and verify
                          redirect                payment

  Booking status          Display status          Maintain authoritative
                                                  state
  -----------------------------------------------------------------------

### 13.2 Example Train Creation

``` mermaid
sequenceDiagram
    participant O as Operator
    participant FE as React Frontend
    participant API as Express API
    participant RT as Train Route
    participant CT as Train Controller
    participant SV as Train Service
    participant DB as MongoDB

    O->>FE: Submit train form
    FE->>API: POST /api/v1/trains
    API->>RT: Match endpoint
    RT->>RT: Authenticate and authorize Operator
    RT->>CT: Call createTrain
    CT->>SV: Pass validated input and operator ID
    SV->>DB: Save train
    DB-->>SV: Created train
    SV-->>CT: Return train
    CT-->>FE: 201 Created
    FE-->>O: Show updated train list
```

### 13.3 Example Admin Role Change

``` mermaid
sequenceDiagram
    participant A as Admin
    participant FE as React Frontend
    participant API as Express API
    participant UR as User Route
    participant UC as User Controller
    participant US as User Service
    participant DB as MongoDB

    A->>FE: Select user and new role
    FE->>API: PATCH /api/v1/admin/users/:userId/role
    API->>UR: Match endpoint
    UR->>UR: Authenticate and authorize Admin
    UR->>UC: Call changeRole
    UC->>US: Pass target ID and permitted role
    US->>DB: Update role and audit details
    DB-->>US: Updated user
    US-->>UC: Return result
    UC-->>FE: Success response
    FE-->>A: Display updated role
```

## 14. Configuration and Environment Management

Configuration must be separated from source code.

Example frontend environment variable:

``` env
VITE_API_BASE_URL=https://your-api-domain.example/api/v1
```

Example backend environment variables:

``` env
PORT=5000
MONGODB_URI=
JWT_SECRET=
CLIENT_URL=
SSLCOMMERZ_STORE_ID=
SSLCOMMERZ_STORE_PASSWORD=
SSLCOMMERZ_IS_LIVE=false
```

These names are examples and may change according to the selected
libraries and hosting platform.

Rules:

-   Keep real `.env` files out of version control.
-   Commit `.env.example` with placeholder values only.
-   Validate required environment variables during application startup.
-   Use separate credentials for development and production.
-   Restrict database and payment credentials to the services that need
    them.
-   Never expose backend-only variables through frontend build-time
    public variables.

## 15. Deployment Architecture

The frontend and backend will be deployed as separate applications.

``` mermaid
flowchart TB
    BROWSER[User Browser]
    HOST[Frontend Hosting]
    APIHOST[Backend Hosting]
    DB[(MongoDB Atlas)]
    SSL[SSLCommerz]

    BROWSER --> HOST
    HOST -->|HTTPS REST API| APIHOST
    APIHOST <--> DB
    APIHOST <--> SSL
    SSL -. Server notification .-> APIHOST
```

Deployment responsibilities:

-   Frontend hosting serves the React application.
-   Backend hosting runs the Express API.
-   MongoDB Atlas stores application data.
-   SSLCommerz handles hosted payment checkout.
-   Environment variables are configured separately for each deployment.
-   CORS allows only the intended frontend production origin.
-   Production logs must not expose secrets or sensitive data.

## 16. Technical Decisions to Confirm

  -----------------------------------------------------------------------
  Decision                Current proposal        Confirmation needed
  ----------------------- ----------------------- -----------------------
  Architecture            Modular monolith        Confirmed direction

  Backend module          Route, Controller,      Use consistently for
  structure               Service, Model          each backend feature

  Frontend structure      Feature-based modules   Use components, hooks,
                                                  services, validations
                                                  as needed

  Frontend routing        React Router            Confirm routing library

  Frontend state          Local state and Context Add a state library
                          where suitable          only if needed

  HTTP client             Shared Fetch or Axios   Select one
                          client                  

  Authentication          JWT-based               Confirm token storage
                          authentication          and refresh strategy

  Database access         MongoDB with Mongoose   Select one; code
                          or native driver        examples currently use
                                                  Mongoose

  Train ownership         Store `createdBy`       Can Operators
                                                  edit/delete another
                                                  Operator's train?

  Station and route       Separate modules        Decide which role
  management                                      manages these records

  Schedule management     Separate module         Decide who can
                                                  create/update/cancel
                                                  schedules

  Train deletion          Deactivate when         Confirm deletion policy
                          historical records      
                          exist                   

  Seat reservation        Journey-segment         Confirm hold duration
                          reservation with        and concurrency
                          temporary holds         strategy

  Payment                 SSLCommerz hosted       Confirm callback/IPN
                          checkout and            configuration
                          server-side validation  

  Deployment              Separate frontend and   Select hosting
                          backend hosting         providers
  -----------------------------------------------------------------------

## 17. Conclusion

NextRail will use a feature-based modular monolithic architecture. The
frontend will be organized into feature modules, while the backend will
separate each business feature into four layers: **Route, Controller,
Service, and Model**.

This structure keeps API definitions, HTTP handling, business rules, and
database operations separate. It also makes the codebase easier to
understand, test, maintain, and extend.

The backend remains the source of truth for user roles, train records,
schedules, seat availability, booking status, fares, and payment status.
The frontend provides the user experience and communicates with the
backend through REST APIs.

The architecture is intended to guide implementation. Items listed as
decisions to confirm must be finalized before the related features are
developed.
