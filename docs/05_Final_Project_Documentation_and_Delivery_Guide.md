# NextRail

## Final Project Documentation & Delivery Guide

**Project:** NextRail\
**Project Type:** MERN-based Railway Service and Ticket Booking
Platform\
**Payment Gateway:** SSLCommerz\
**Target Domain:** Bangladesh railway routes and services\
**Version:** 1.0\
**Status:** Project documentation baseline

------------------------------------------------------------------------

## 1. Project Summary

NextRail is a web-based railway service and ticket booking platform
designed around railway routes in Bangladesh. It provides a central
interface where passengers can search trains, explore schedules, select
seats, create bookings, and pay online through SSLCommerz.

The system has three primary roles:

-   **Passenger:** Searches journeys, books seats, pays for bookings,
    and views their own booking history.
-   **Operator:** Creates, updates, and deletes or deactivates train
    records.
-   **Admin:** Manages user roles and controls privileged role
    assignment.

NextRail is designed using the MERN stack and a module-based
architecture to keep the codebase organized, maintainable, and
extensible.

------------------------------------------------------------------------

## 2. Project Objectives

1.  Make train and schedule information easier to discover.
2.  Provide a straightforward online booking workflow.
3.  Reduce seat allocation conflicts through server-side validation.
4.  Support secure online payments through SSLCommerz.
5.  Separate passenger, operator, and administrator permissions.
6.  Keep frontend and backend modules maintainable and independently
    understandable.
7.  Provide a foundation that can be extended with additional railway
    services.

------------------------------------------------------------------------

## 3. Project Scope

### 3.1 Included in the Initial Scope

-   User registration and login
-   Passenger, operator, and admin roles
-   Train listing and search
-   Train record management by operators
-   Station, route, and schedule information
-   Seat availability and selection
-   Booking creation and passenger booking history
-   SSLCommerz payment initiation and server-side verification
-   Admin user listing and role changes
-   Responsive frontend
-   Backend validation, authorization, and error handling

### 3.2 Excluded or Subject to Later Approval

-   Live GPS train tracking
-   Integration with railway signaling or operational control systems
-   Automated refunds unless a refund policy and gateway flow are
    approved
-   SMS or email notification services unless added to scope
-   Native Android/iOS applications
-   Advanced analytics and revenue forecasting

------------------------------------------------------------------------

## 4. Technology Stack

The following stack is the project baseline. Exact package versions
should be recorded in the repositories' package files.

  -----------------------------------------------------------------------
  Layer                               Technology
  ----------------------------------- -----------------------------------
  Frontend                            React / Next.js or the frontend
                                      framework selected by the team

  Language                            JavaScript or TypeScript, according
                                      to the repository setup

  Styling                             Tailwind CSS or the selected UI
                                      styling system

  Backend                             Node.js and Express.js

  Database                            MongoDB

  Data Modeling                       Mongoose or the database access
                                      approach selected by the team

  Authentication                      Token-based authentication with
                                      backend verification

  Payment                             SSLCommerz

  API Style                           REST API

  Version Control                     Git and GitHub

  Deployment                          Selected frontend/backend hosting
                                      and MongoDB hosting providers
  -----------------------------------------------------------------------

**Consistency note:** The architecture document and actual repositories
must agree on the final frontend framework, language, data-access
library, authentication strategy, and deployment providers. Update this
table if implementation decisions change.

------------------------------------------------------------------------

## 5. System Architecture

NextRail follows a modular monolithic application architecture. The
frontend and backend are separated into their own applications, while
each application is organized by feature modules.

### 5.1 High-Level Architecture

``` mermaid
flowchart TD
    U[Passenger / Operator / Admin] --> FE[Frontend Application]
    FE --> API[REST API - Express]
    API --> AUTH[Authentication and Authorization]
    API --> MOD[Feature Modules]
    MOD --> DB[(MongoDB)]
    MOD --> PAY[SSLCommerz Integration]
    PAY --> GATEWAY[SSLCommerz Gateway]
    GATEWAY --> VERIFY[Backend Payment Verification]
    VERIFY --> DB
```

### 5.2 Backend Module Structure

Each backend feature module uses four main layers:

1.  **Route:** Defines the HTTP endpoint and middleware chain.
2.  **Controller:** Reads request data, calls the service, and returns
    an HTTP response.
3.  **Service:** Implements business rules and coordinates operations.
4.  **Model:** Defines or accesses persistent data.

Example structure:

``` text
server/
└── src/
    ├── config/
    ├── middleware/
    ├── modules/
    │   ├── auth/
    │   │   ├── auth.route.js
    │   │   ├── auth.controller.js
    │   │   ├── auth.service.js
    │   │   └── auth.model.js
    │   ├── users/
    │   ├── trains/
    │   ├── stations/
    │   ├── routes/
    │   ├── schedules/
    │   ├── bookings/
    │   ├── seats/
    │   └── payments/
    ├── utils/
    ├── app.js
    └── server.js
```

### 5.3 Frontend Module Structure

Frontend modules group code by feature. A feature may contain
components, hooks, API services, and validation schemas.

``` text
client/
└── src/
    ├── app/
    │   ├── (public)/
    │   ├── (passenger)/
    │   ├── (operator)/
    │   └── (admin)/
    ├── modules/
    │   ├── auth/
    │   ├── trains/
    │   ├── stations/
    │   ├── schedules/
    │   ├── bookings/
    │   ├── seats/
    │   ├── payments/
    │   └── users/
    ├── components/
    ├── hooks/
    ├── lib/
    └── utils/
```

The frontend route groups and folder names should be adjusted to the
selected framework's routing conventions.

------------------------------------------------------------------------

## 6. Roles and Permissions

  ------------------------------------------------------------------------------------
  Feature                              Passenger           Operator              Admin
  --------------------------- ------------------ ------------------ ------------------
  View public train                          Yes                Yes                Yes
  information                                                       

  Search trains and schedules                Yes                Yes                Yes

  Create a passenger booking                 Yes                 No         No, unless
                                                                            separately
                                                                              approved

  View own bookings                          Yes     Not applicable     Not applicable

  Create train                                No                Yes    Not included in
                                                                    initial permission
                                                                                 model

  Update train                                No                Yes    Not included in
                                                                    initial permission
                                                                                 model

  Delete/deactivate train                     No                Yes    Not included in
                                                                    initial permission
                                                                                 model

  Change user role                            No                 No                Yes

  Manage                                 Pending            Pending            Pending
  stations/routes/schedules                                         
  ------------------------------------------------------------------------------------

### 6.1 Authorization Principles

-   Public registration always creates a passenger account.
-   Users cannot assign privileged roles to themselves.
-   Only admins can change user roles.
-   Only operators can perform the confirmed train CRUD operations.
-   Passengers can access only their own private bookings and related
    payment information.
-   Backend authorization is mandatory. Frontend route protection is
    only a user-experience measure.
-   Any permission not explicitly approved must be denied until the
    policy is finalized.

------------------------------------------------------------------------

## 7. Core Functional Workflows

### 7.1 Passenger Journey

``` mermaid
flowchart TD
    A[Register or Log In] --> B[Search Train]
    B --> C[Select Journey and Schedule]
    C --> D[View Available Seats]
    D --> E[Select Seats]
    E --> F[Backend Validates Availability]
    F --> G[Create Booking]
    G --> H[Start SSLCommerz Payment]
    H --> I[Backend Verifies Transaction]
    I --> J[Show Booking and Payment Status]
```

### 7.2 Operator Journey

``` mermaid
flowchart TD
    A[Operator Logs In] --> B[Open Train Management]
    B --> C[Create / Update / Deactivate Train]
    C --> D[Backend Checks Operator Permission]
    D --> E{Authorized and Valid?}
    E -- No --> F[Return Error]
    E -- Yes --> G[Save Train Information]
    G --> H[Show Updated Train Data]
```

### 7.3 Admin Journey

``` mermaid
flowchart TD
    A[Admin Logs In] --> B[Open User Management]
    B --> C[Select User]
    C --> D[Choose Supported Role]
    D --> E[Backend Verifies Admin Role]
    E --> F{Authorized and Valid?}
    F -- No --> G[Reject Request]
    F -- Yes --> H[Update User Role]
```

------------------------------------------------------------------------

## 8. Core Business Rules

### 8.1 Seat Allocation

Seat availability depends on the schedule and journey segment, not
merely on whether a seat has ever been booked.

Represent a journey as a half-open station interval:

`[fromSequence, toSequence)`

Two journeys conflict for the same seat and schedule when:

`A.fromSequence < B.toSequence AND B.fromSequence < A.toSequence`

This allows a seat to be reused for non-overlapping segments while
preventing two passengers from occupying it on overlapping segments.

### 8.2 Booking

-   The passenger identity must come from verified authentication data.
-   The server validates train, schedule, stations, date, seats, and
    fare.
-   The server calculates the amount; it must not trust a
    browser-supplied amount.
-   Booking references must be unique.
-   Passengers may view only their own booking records.
-   Seat allocation must be safe under concurrent requests.

### 8.3 Payment

-   The backend creates the SSLCommerz transaction.
-   The backend verifies the transaction using the gateway's supported
    verification process.
-   Transaction identity, amount, currency, and booking association must
    match.
-   A browser return URL alone is not proof of payment.
-   Repeated gateway callbacks must be handled idempotently.
-   Failed or cancelled payments must not mark a booking as paid.

------------------------------------------------------------------------

## 9. Data Model Overview

The following collections are expected at a conceptual level. Exact
fields and references are defined in the system design and implemented
schema.

  Collection           Purpose
  -------------------- ---------------------------------------------------
  `users`              User account, authentication reference, and role
  `trains`             Train identity and train information
  `stations`           Railway station information
  `routes`             Ordered station sequence for a railway route
  `schedules`          Train journey schedule and travel date/time
  `seats`              Seat identifiers and train/class associations
  `bookings`           Passenger booking and journey details
  `seatReservations`   Temporary holds and allocated seat segments
  `payments`           SSLCommerz transaction details and payment status

Important integrity rules:

-   Preserve historical booking and payment references.
-   Avoid physical deletion of records that are needed by historical
    bookings.
-   Use indexes for common search and uniqueness requirements.
-   Use concurrency-safe database operations for seat allocation.
-   Use MongoDB transactions only when the deployed MongoDB topology
    supports them.

------------------------------------------------------------------------

## 10. API Design Overview

The backend exposes versioned REST endpoints under:

`/api/v1`

Illustrative endpoint groups:

  --------------------------------------------------------------------------------
  Module                  Example Endpoints                Purpose
  ----------------------- -------------------------------- -----------------------
  Auth                    `/auth/register`, `/auth/login`  Account access

  Users                   `/users/me`, `/admin/users`,     Profile and role
                          `/admin/users/:userId/role`      management

  Trains                  `/trains`, `/trains/:trainId`    Train browsing and
                                                           operator management

  Stations                `/stations`                      Station information

  Routes                  `/routes`                        Route information

  Schedules               `/schedules`,                    Schedule information
                          `/schedules/search`              and search

  Seats                   `/schedules/:scheduleId/seats`   Seat availability

  Bookings                `/bookings`,                     Booking creation and
                          `/bookings/:bookingId`           passenger history

  Payments                `/payments/initiate`,            Payment session and
                          `/payments/verify`               verification
  --------------------------------------------------------------------------------

These are endpoint examples, not a substitute for the complete endpoint
contract in Document 2 and the implemented API.

------------------------------------------------------------------------

## 11. Security Requirements

-   Store passwords using a suitable password-hashing algorithm through
    the selected authentication implementation.
-   Keep database credentials, JWT secrets, and SSLCommerz credentials
    out of source control.
-   Verify authentication tokens on protected backend routes.
-   Enforce role permissions and resource ownership on the backend.
-   Validate and sanitize incoming request data.
-   Apply appropriate CORS, rate-limiting, and security-header policies.
-   Avoid returning internal stack traces or secret configuration in
    production.
-   Do not log passwords, access tokens, or payment secrets.
-   Verify all payment results on the server.
-   Use HTTPS in production.
-   Protect against duplicate seat reservations and duplicate payment
    processing.

------------------------------------------------------------------------

## 12. Testing and Quality Assurance

Testing is organized into:

-   Unit testing
-   Integration testing
-   API testing
-   System and end-to-end testing
-   UI and responsive testing
-   Security testing
-   Performance testing
-   User acceptance testing

The complete test cases and RTM are maintained in Document 4.

### 12.1 Critical Areas to Test

1.  New users always receive the passenger role.
2.  Passenger and operator accounts cannot change user roles.
3.  Passenger cannot access another passenger's booking.
4.  Only an operator can perform the confirmed train CRUD operations.
5.  Invalid station order is rejected.
6.  Overlapping seat reservations cannot both succeed.
7.  Concurrent requests cannot create conflicting confirmed seat
    allocations.
8.  SSLCommerz payment is verified server-side.
9.  Wrong amount or currency cannot mark a booking paid.
10. Repeated payment callbacks do not duplicate payment effects.

------------------------------------------------------------------------

## 13. Development Workflow

A recommended development sequence:

1.  Create separate frontend and backend repositories.
2.  Configure environment variables and database connection.
3.  Implement authentication and role verification.
4.  Implement shared validation and error handling.
5.  Implement train, station, route, and schedule modules.
6.  Implement train search and schedule browsing.
7.  Implement seat availability and reservation logic.
8.  Implement booking creation and passenger booking history.
9.  Integrate SSLCommerz payment initiation and verification.
10. Implement admin user and role management.
11. Complete unit, integration, API, and end-to-end testing.
12. Deploy staging builds and perform acceptance testing.
13. Configure production secrets, database backups, and deployment.
14. Perform production smoke tests and prepare the final release.

### 13.1 Git and Repository Practices

-   Keep frontend and backend source code in their designated
    repositories.
-   Use meaningful commit messages.
-   Do not commit `.env` files, credentials, build output, or
    dependencies.
-   Maintain a useful `.env.example` containing variable names and safe
    placeholders only.
-   Review pull requests or changes before merging where team workflow
    permits.
-   Keep README instructions synchronized with actual setup and
    deployment steps.

------------------------------------------------------------------------

## 14. Environment Configuration

Use environment variables for environment-specific configuration.

Illustrative backend variables:

``` env
NODE_ENV=development
PORT=5000
MONGODB_URI=
DATABASE_NAME=
JWT_SECRET=
CLIENT_URL=http://localhost:3000

SSLCOMMERZ_STORE_ID=
SSLCOMMERZ_STORE_PASSWORD=
SSLCOMMERZ_IS_LIVE=false
```

Illustrative frontend variables:

``` env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
```

Only values explicitly intended for browser exposure may use a public
frontend variable prefix. Never place private payment credentials or
server secrets in public frontend variables.

The exact variable names must match the implementation. Keep actual
credentials in local environment files or the hosting provider's secret
settings.

------------------------------------------------------------------------

## 15. Deployment and Release

### 15.1 Deployment Preparation

-   Confirm production environment variables.
-   Confirm database network access and authentication.
-   Confirm CORS allows only the intended frontend origins.
-   Configure the production SSLCommerz credentials and callback URLs.
-   Confirm the production database supports any transaction features
    used by the application.
-   Build and test the frontend and backend.
-   Verify that no secret is exposed in the frontend bundle or
    repository.
-   Configure logging and database backups.

### 15.2 Post-Deployment Smoke Tests

-   Open the public home page.
-   Register or log in using an approved test account.
-   Search for a valid train schedule.
-   Verify operator access to train management.
-   Verify passenger access restrictions.
-   Verify admin-only role management.
-   Verify booking and seat availability using safe test data.
-   Verify payment using the gateway's approved production test
    procedure, without creating unintended real charges.
-   Inspect server logs for unexpected errors.

### 15.3 Rollback Considerations

If a release causes critical issues:

1.  Stop or disable the affected feature if possible.
2.  Revert to the last stable application deployment.
3.  Preserve logs and transaction records for investigation.
4.  Do not manually change payment or booking status without verified
    evidence.
5.  Apply a reviewed fix and repeat the relevant tests before
    redeployment.

------------------------------------------------------------------------

## 16. Project Risks and Mitigation

  -----------------------------------------------------------------------
  Risk                    Potential Impact        Mitigation
  ----------------------- ----------------------- -----------------------
  Concurrent seat booking Double allocation       Atomic reservation
                                                  logic, conflict checks,
                                                  and concurrency tests

  Unverified payment      Incorrect paid status   Server-side gateway
  callback                                        verification and
                                                  idempotency

  Incorrect role          Unauthorized operations Backend middleware and
  enforcement                                     negative authorization
                                                  tests

  Invalid route sequence  Impossible journey      Validate station order
                          booking                 on the backend

  Accidental deletion of  Broken booking history  Soft
  referenced data                                 deletion/deactivation
                                                  and referential
                                                  integrity checks

  Exposed credentials     Account or payment      Environment variables,
                          compromise              secret management, and
                                                  repository review

  Unclear management      Unauthorized or         Confirm station, route,
  permissions             inconsistent data       schedule, and
                          changes                 cross-operator policies
                                                  before implementation

  External gateway outage Payment interruption    Clear pending/failure
                                                  states and safe
                                                  retry/reconciliation
                                                  process
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 17. Pending Decisions

These decisions must be confirmed by the project team before the related
functionality is finalized.

  -----------------------------------------------------------------------
  ID                      Decision                Status
  ----------------------- ----------------------- -----------------------
  DEC-01                  Can an operator edit or Pending
                          deactivate trains       
                          created by another      
                          operator?               

  DEC-02                  Which role manages      Pending
                          stations and railway    
                          routes?                 

  DEC-03                  Which role creates and  Pending
                          updates schedules?      

  DEC-04                  What is the temporary   Pending
                          seat-hold duration?     

  DEC-05                  What is the             Pending
                          cancellation and refund 
                          policy?                 

  DEC-06                  How will fares be       Pending
                          calculated?             

  DEC-07                  Can admin view all      Pending
                          bookings and payment    
                          records, or only manage 
                          roles?                  

  DEC-08                  What currency and       Confirm before
                          production SSLCommerz   production
                          configuration will be   
                          used?                   

  DEC-09                  What exact              Confirm in
                          authentication token    implementation
                          storage and refresh     
                          strategy will be        
                          implemented?            
  -----------------------------------------------------------------------

Until a permission is approved, the backend should deny the
corresponding write action rather than infer permission.

------------------------------------------------------------------------

## 18. Final Deliverables Checklist

### Documentation

-   [ ] Document 1 --- Project Overview
-   [ ] Document 2 --- System Design and Architecture
-   [ ] Document 3 --- Functional Requirements, Non-Functional
    Requirements, and Business Logic
-   [ ] Document 4 --- Testing Requirements and RTM
-   [ ] Document 5 --- Final Project Documentation and Delivery Guide

### Source Code and Project Assets

-   [ ] Frontend repository
-   [ ] Backend repository
-   [ ] `.env.example` files
-   [ ] Database schema/models
-   [ ] API implementation
-   [ ] Frontend implementation
-   [ ] Payment integration
-   [ ] Test code and test results
-   [ ] README setup instructions
-   [ ] Deployment configuration

### Release Evidence

-   [ ] Screenshots of important workflows
-   [ ] API test evidence
-   [ ] Test execution summary
-   [ ] Known issues and limitations
-   [ ] Deployment URLs
-   [ ] Final demonstration or presentation materials, if required

Do not mark a deliverable complete until the corresponding artifact
exists and has been reviewed.

------------------------------------------------------------------------

## 19. Final Conclusion

NextRail is planned as a modular railway service and ticket booking
platform for Bangladesh railway journeys. Its core design separates
passenger, operator, and administrator responsibilities and uses
backend-enforced security for protected operations.

The system's most important correctness requirements are secure role
management, passenger booking ownership, conflict-free seat allocation,
and verified SSLCommerz payment processing. The five project documents
provide a shared reference for scope, architecture, requirements,
testing, and delivery.

As development decisions are finalized, update the relevant documents
and keep them consistent with the actual codebase. The implemented
system, test evidence, and deployment configuration remain the final
source of truth for project delivery.
