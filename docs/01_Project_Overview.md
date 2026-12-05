# RailConnect BD --- Project Overview

> **Document:** 01 --- Project Overview\
> **Project Type:** Web-based Railway Service and Ticket Booking System\
> **Proposed Architecture:** MERN Stack\
> **Payment Gateway:** SSLCommerz\
> **Document Status:** Initial Proposal

------------------------------------------------------------------------

## 1. Project Introduction

RailConnect BD is a web-based railway service platform inspired by
Bangladesh Railway. It is intended to make train information and ticket
booking more accessible through a single online application.

Passengers will be able to search for trains using their departure
station, destination, and journey date. They will be able to review
available train information, reserve seats, pay online through
SSLCommerz, and access their booking records.

The system will provide separate access for three user roles:

-   **Passenger:** Searches for trains and manages personal ticket
    bookings.
-   **Operator:** Adds, edits, and deletes train records.
-   **Admin:** Manages user roles and oversees administrative
    activities.

The application will use the MERN stack, with MongoDB for data storage,
Express.js and Node.js for the backend, and React.js for the frontend.

## 2. Problem Statement

Traditional or fragmented ticketing processes can make it difficult for
passengers to find relevant train information, check availability, and
manage bookings conveniently. Railway service information and
operational data also need to be maintained in an organized way.

RailConnect BD aims to address these problems by providing:

-   A centralized platform for train information.
-   An online train-search and ticket-booking process.
-   A digital payment process through SSLCommerz.
-   Role-based access for passengers, operators, and administrators.
-   A structured way for operators to maintain train records.

This project is an academic software development proposal. It is not
presented as an official Bangladesh Railway platform.

## 3. Project Objectives

The main objectives are to:

1.  Develop a responsive web application for railway services.
2.  Allow passengers to search for trains by route and journey date.
3.  Provide an online ticket-booking experience.
4.  Integrate SSLCommerz for online payment processing.
5.  Allow operators to add, edit, and delete train records.
6.  Restrict user-role changes to administrators.
7.  Protect application features through authentication and role-based
    authorization.
8.  Maintain train, booking, and payment information in a structured
    database.
9.  Provide a foundation for future railway-service features.

## 4. Project Scope

### 4.1 In Scope

The initial version is expected to include:

-   User registration and login.
-   Three roles: Passenger, Operator, and Admin.
-   Role-based access control.
-   Train listing and train search.
-   Search by departure station, destination, and journey date.
-   Train information and route details.
-   Passenger ticket booking.
-   Seat availability and reservation logic.
-   SSLCommerz payment integration.
-   Booking history for passengers.
-   Train record management by operators.
-   User-role management by administrators.
-   Basic administrative and operational views.

### 4.2 Out of Scope for the Initial Version

The following features may be considered for later versions unless they
are added to the approved requirements:

-   Live GPS-based train tracking.
-   Official integration with Bangladesh Railway systems.
-   Real-time synchronization with railway control systems.
-   Mobile applications for Android or iOS.
-   AI-based route or journey recommendations.
-   Automated coordination with physical railway stations.
-   Advanced refund automation, subject to payment-provider support and
    project requirements.

## 5. Target Users and Roles

The system has three primary roles.

  -----------------------------------------------------------------------
  Role                    Main responsibility     Main access
  ----------------------- ----------------------- -----------------------
  Passenger               Find trains and book    Train search, booking,
                          tickets                 payment, personal
                                                  booking history

  Operator                Maintain train records  Add, edit, and delete
                                                  train records

  Admin                   Manage user roles and   View/manage users and
                          administrative access   change user roles
  -----------------------------------------------------------------------

### 5.1 Passenger

A Passenger is an end user who uses the platform to plan a journey and
purchase tickets.

Expected capabilities:

-   Register and log in.
-   Search trains by departure station, destination, and date.
-   View train details and available booking information.
-   Select an eligible journey and reserve a seat.
-   Complete payment through SSLCommerz.
-   View personal booking and payment records.
-   Access personal ticket information.

### 5.2 Operator

An Operator is responsible for maintaining train records in the
application.

Expected capabilities:

-   Log in to the operator area.
-   Add new train records.
-   Edit existing train records.
-   Delete train records, subject to applicable data-integrity rules.

Operators must not be allowed to change user roles. Their permissions
are limited to the operational features explicitly assigned to the
Operator role.

### 5.3 Admin

An Admin is responsible for user-role administration and access
governance.

Expected capabilities:

-   Access the administrative area.
-   View user accounts and their assigned roles.
-   Change a user's role, for example Passenger to Operator or Operator
    to Passenger.
-   Review administrative information needed to manage access.

**Role-management rule:** Only an Admin can change user roles.
Passengers and Operators must not be able to promote themselves or other
users.

## 6. High-Level Role Permission Summary

  Feature                   Passenger   Operator   Admin
  ------------------------ ----------- ---------- -------
  Register / log in            Yes        Yes       Yes
  Search and view trains       Yes        Yes       Yes
  Make a ticket booking        Yes         No       No
  Make an online payment       Yes         No       No
  View personal bookings       Yes         No       No
  Add a train                  No         Yes       No
  Edit a train                 No         Yes       No
  Delete a train               No         Yes       No
  View user accounts           No          No       Yes
  Change user roles            No          No       Yes

> This is the initial high-level permission proposal. Detailed
> permissions, API-level authorization rules, and exceptional cases will
> be specified in the System Design and Requirements documents.

## 7. Proposed Train and Route Data

The initial dataset may use real Bangladesh railway train names and
routes as sample application data.

  Train name             Example route
  ---------------------- ----------------------
  Subarna Express        Dhaka --- Chattogram
  Sonar Bangla Express   Dhaka --- Chattogram
  Turna Nishita          Dhaka --- Chattogram
  Parabat Express        Dhaka --- Sylhet
  Upaban Express         Dhaka --- Sylhet
  Ekota Express          Dhaka --- Panchagarh
  Sundarban Express      Dhaka --- Khulna
  Jamuna Express         Dhaka --- Tarakandi

**Data accuracy note:** These are proposed sample services for
development. Train routes, intermediate stops, operating days,
schedules, and other operational details must be verified against
reliable, current sources before being treated as accurate. The
application must not imply that it is connected to official Bangladesh
Railway data unless such an integration is actually implemented and
authorized.

## 8. Proposed Technology Stack

  -----------------------------------------------------------------------
  Layer                   Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                React.js                User interface and
                                                  client-side
                                                  interactions

  Backend                 Node.js                 Server-side JavaScript
                                                  runtime

  Backend framework       Express.js              REST API and request
                                                  handling

  Database                MongoDB                 Store users, trains,
                                                  bookings, and payments

  Authentication          JWT-based               Verify authenticated
                          authentication          users

  Authorization           Role-based access       Restrict features by
                          control (RBAC)          user role

  Payment gateway         SSLCommerz              Process online payments

  UI styling              Tailwind CSS (proposed) Responsive interface
                                                  styling
  -----------------------------------------------------------------------

The final library choices, project structure, and implementation details
will be documented in the System Design and Architecture document.

## 9. High-Level System Workflow

The following diagram presents the main passenger booking and payment
journey.

``` mermaid
flowchart TD
    A[Passenger opens RailConnect BD] --> B[Register or log in]
    B --> C[Search trains by route and date]
    C --> D[View train and availability details]
    D --> E[Select journey and seat]
    E --> F[Create pending booking]
    F --> G[Proceed to SSLCommerz]
    G --> H{Payment result}
    H -->|Verified successful| I[Confirm booking]
    H -->|Failed or cancelled| J[Keep booking unpaid or mark payment failed]
    I --> K[Make ticket information available]
    J --> L[Allow retry or apply booking-expiry rules]
```

The backend must verify payment status with SSLCommerz before marking a
booking as paid or confirmed. A browser redirect alone must not be
treated as proof of successful payment.

## 10. Main System Modules

The application is expected to be divided into the following logical
modules:

  -----------------------------------------------------------------------
  Module                              Purpose
  ----------------------------------- -----------------------------------
  Authentication                      Registration, login, and identity
                                      verification

  User and Role Management            User accounts and
                                      administrator-controlled role
                                      changes

  Train Management                    Add, edit, delete, and display
                                      train records

  Train Search                        Search trains using journey
                                      information

  Booking Management                  Create and manage passenger
                                      bookings

  Seat Reservation                    Check and reserve seats while
                                      preventing conflicting bookings

  Payment Management                  Initiate and verify SSLCommerz
                                      transactions

  Passenger Dashboard                 Show personal bookings and ticket
                                      information

  Operator Dashboard                  Provide train-management features

  Admin Dashboard                     Provide user and role-management
                                      features
  -----------------------------------------------------------------------

## 11. Key Project Considerations

The following matters should guide later requirements and design
decisions:

1.  **Secure authorization:** Permissions must be checked on the
    backend, not only by hiding frontend buttons.
2.  **Role-change protection:** Only an authenticated Admin may change a
    user's role.
3.  **Train data integrity:** Deleting a train must not silently corrupt
    existing bookings or payment records. The final deletion policy must
    be defined in the requirements.
4.  **Seat availability:** The system must prevent two passengers from
    successfully reserving the same seat for overlapping journey
    segments.
5.  **Payment verification:** Payment status must be verified by the
    backend using the payment provider's supported validation process.
6.  **Booking consistency:** Booking, seat reservation, and payment
    states must follow clearly defined business rules.
7.  **Data accuracy:** Sample railway information must be verified
    before being presented as current operational information.

## 12. Assumptions and Dependencies

-   The project will initially use sample train and route data.
-   The application will be developed as a web application.
-   Users will have internet access to use the platform.
-   SSLCommerz merchant credentials and required configuration will be
    available for payment integration and testing.
-   Payment integration will follow SSLCommerz's current technical
    documentation and supported validation process.
-   The initial user roles will be Passenger, Operator, and Admin.
-   Admin role assignment will be controlled through protected
    administrative functionality.
-   Actual railway schedules and availability will not be guaranteed
    unless a reliable source or authorized integration is implemented.

## 13. Expected Outcomes

At the end of the project, the expected deliverable is a working web
application that:

-   Provides a common platform for train search and ticket booking.
-   Supports Passenger, Operator, and Admin roles.
-   Allows Operators to add, edit, and delete train records.
-   Ensures that only Admins can change user roles.
-   Supports online payment through SSLCommerz.
-   Maintains user, train, booking, and payment data.
-   Applies authentication and backend role-based authorization.
-   Provides a foundation for future improvements.

## 14. Future Enhancements

Possible future improvements include:

-   Live train-status updates.
-   QR-code-based ticket verification.
-   Email or SMS booking notifications.
-   Advanced reporting and analytics.
-   Automated refund workflows.
-   More detailed route and intermediate-station management.
-   Mobile application support.
-   Integration with authorized railway data sources.

## 15. Conclusion

RailConnect BD is proposed as a MERN-based railway service and
ticket-booking platform. It will provide passengers with an online
booking experience, operators with train-record management capabilities,
and administrators with exclusive control over user-role changes.

The project will demonstrate practical software engineering concepts,
including requirement analysis, full-stack web development, database
design, authentication, authorization, payment gateway integration, and
software testing.

This Project Overview establishes the initial vision and scope. Detailed
architecture, functional and non-functional requirements, business
rules, and testing specifications will be documented separately.
