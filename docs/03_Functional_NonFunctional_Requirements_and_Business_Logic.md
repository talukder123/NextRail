# NextRail

## Functional Requirements, Non-Functional Requirements & Business Logic

**Document:** 03 --- Requirements Specification\
**Project:** NextRail\
**System Type:** MERN-based Railway Service and Ticket Booking Platform\
**Payment Gateway:** SSLCommerz\
**Version:** 1.0\
**Status:** Draft for development

------------------------------------------------------------------------

## 1. Introduction

### 1.1 Purpose

This document specifies the functional requirements, non-functional
requirements, business rules, and core workflows of NextRail. It acts as
a reference for frontend and backend development, testing, and
requirement validation.

### 1.2 Scope

NextRail is a web-based railway service platform focused on Bangladesh
railway routes. It allows passengers to search trains and schedules,
select seats, make bookings, and pay online. Operators manage train
information, while administrators manage user roles and system-level
access.

### 1.3 System Roles

  -----------------------------------------------------------------------
  Role                                Description
  ----------------------------------- -----------------------------------
  `passenger`                         Searches trains, books seats, pays
                                      for bookings, and manages their own
                                      bookings.

  `operator`                          Creates, updates, and deletes train
                                      records.

  `admin`                             Manages user roles and has
                                      administrative access to user-role
                                      management.
  -----------------------------------------------------------------------

**Role assignment rule:** New public registrations must receive the
`passenger` role by default. Users cannot choose `operator` or `admin`
during public registration. Only an authorized administrator can change
a user's role.

### 1.4 Requirement Priority

  -----------------------------------------------------------------------
  Priority                            Meaning
  ----------------------------------- -----------------------------------
  Must                                Essential for the system to work
                                      correctly.

  Should                              Important, but the system can
                                      operate without it temporarily.

  Could                               Useful enhancement that may be
                                      implemented if time allows.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 2. Functional Requirements (FR)

Functional requirements describe the operations and services that
NextRail must provide.

### 2.1 Authentication and Account Management

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-AUTH-01              The system shall allow  Must
                          a visitor to register   
                          using the required      
                          account information.    

  FR-AUTH-02              The system shall assign Must
                          the `passenger` role to 
                          every newly registered  
                          public account.         

  FR-AUTH-03              The system shall allow  Must
                          registered users to log 
                          in and log out.         

  FR-AUTH-04              The system shall        Must
                          authenticate protected  
                          requests using a valid  
                          authentication token.   

  FR-AUTH-05              The system shall allow  Should
                          an authenticated user   
                          to view and update      
                          permitted profile       
                          information.            

  FR-AUTH-06              The system shall reject Must
                          requests with missing,  
                          invalid, or expired     
                          authentication          
                          credentials.            

  FR-AUTH-07              The system shall        Must
                          enforce role            
                          permissions on the      
                          backend for every       
                          protected operation.    
  -----------------------------------------------------------------------

### 2.2 Train Management

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-TRAIN-01             The system shall allow  Must
                          visitors and passengers 
                          to view available train 
                          information.            

  FR-TRAIN-02             The system shall allow  Must
                          passengers to search    
                          trains using origin,    
                          destination, and travel 
                          date.                   

  FR-TRAIN-03             The system shall        Must
                          display relevant train  
                          details, including      
                          train name/number,      
                          route, and available    
                          schedule information.   

  FR-TRAIN-04             The system shall allow  Must
                          an authorized operator  
                          to create a train       
                          record.                 

  FR-TRAIN-05             The system shall allow  Must
                          an authorized operator  
                          to update train         
                          information.            

  FR-TRAIN-06             The system shall allow  Must
                          an authorized operator  
                          to delete or deactivate 
                          a train record          
                          according to            
                          data-integrity rules.   

  FR-TRAIN-07             The system shall        Must
                          validate required train 
                          fields before saving a  
                          record.                 

  FR-TRAIN-08             The system shall        Must
                          prevent unauthorized    
                          passengers from         
                          creating, updating, or  
                          deleting train records. 
  -----------------------------------------------------------------------

### 2.3 Station, Route, and Schedule Information

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-ROUTE-01             The system shall store  Must
                          station information     
                          required to describe    
                          railway journeys.       

  FR-ROUTE-02             The system shall        Must
                          represent a railway     
                          route as an ordered     
                          sequence of stations.   

  FR-ROUTE-03             The system shall        Must
                          associate schedules     
                          with the relevant train 
                          and route.              

  FR-ROUTE-04             The system shall        Must
                          display departure and   
                          arrival information     
                          where schedule data is  
                          available.              

  FR-ROUTE-05             The system shall        Must
                          validate that a         
                          journey's boarding      
                          station occurs before   
                          its destination station 
                          on the selected route.  

  FR-ROUTE-06             The system shall        Must
                          provide a way to        
                          maintain station,       
                          route, and schedule     
                          data.                   
  -----------------------------------------------------------------------

**Permission note:** The initial confirmed permission model specifies
operator train CRUD and admin-only role changes. It does not yet assign
station, route, or schedule CRUD to a role. Those permissions must be
confirmed before implementation; they must not be inferred from
train-management permission.

### 2.4 Seat Availability and Selection

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-SEAT-01              The system shall        Must
                          display seats available 
                          for the selected train  
                          schedule and journey    
                          segment.                

  FR-SEAT-02              The system shall allow  Must
                          a passenger to select   
                          one or more available   
                          seats.                  

  FR-SEAT-03              The system shall        Must
                          prevent a seat from     
                          being booked by         
                          overlapping journey     
                          segments for the same   
                          schedule.               

  FR-SEAT-04              The system shall        Should
                          temporarily hold        
                          selected seats during   
                          the booking process for 
                          a limited period.       

  FR-SEAT-05              The system shall        Should
                          release an expired or   
                          unsuccessful temporary  
                          seat hold.              

  FR-SEAT-06              The system shall        Must
                          revalidate seat         
                          availability on the     
                          backend before          
                          confirming a booking.   
  -----------------------------------------------------------------------

### 2.5 Booking Management

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-BOOK-01              The system shall allow  Must
                          an authenticated        
                          passenger to create a   
                          booking for an          
                          available journey.      

  FR-BOOK-02              The system shall        Must
                          associate each booking  
                          with its passenger,     
                          train schedule, journey 
                          segment, and selected   
                          seats.                  

  FR-BOOK-03              The system shall        Must
                          calculate the booking   
                          amount using trusted    
                          server-side fare        
                          information.            

  FR-BOOK-04              The system shall        Must
                          generate a unique       
                          booking reference.      

  FR-BOOK-05              The system shall allow  Must
                          a passenger to view     
                          only their own          
                          bookings.               

  FR-BOOK-06              The system shall        Must
                          display booking details 
                          and payment status.     

  FR-BOOK-07              The system shall        Must
                          prevent a passenger     
                          from accessing or       
                          modifying another       
                          passenger's booking.    

  FR-BOOK-08              The system shall        Must
                          prevent duplicate       
                          active bookings for the 
                          same seat and           
                          overlapping journey     
                          segment.                

  FR-BOOK-09              The system should       Should
                          support booking         
                          cancellation according  
                          to the cancellation     
                          policy configured for   
                          the system.             
  -----------------------------------------------------------------------

### 2.6 Payment Management --- SSLCommerz

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-PAY-01               The system shall allow  Must
                          a passenger to initiate 
                          payment for an eligible 
                          booking.                

  FR-PAY-02               The backend shall       Must
                          create the payment      
                          session with SSLCommerz 
                          using server-side       
                          credentials.            

  FR-PAY-03               The system shall        Must
                          redirect the passenger  
                          to the payment gateway  
                          when required by the    
                          gateway flow.           

  FR-PAY-04               The backend shall       Must
                          verify the payment      
                          result with SSLCommerz  
                          before marking a        
                          booking as paid.        

  FR-PAY-05               The system shall        Must
                          validate the            
                          transaction identity,   
                          expected amount, and    
                          currency during payment 
                          verification.           

  FR-PAY-06               The system shall record Must
                          payment transaction     
                          details and their       
                          status.                 

  FR-PAY-07               The system shall handle Must
                          successful, failed,     
                          cancelled, and invalid  
                          payment outcomes.       

  FR-PAY-08               The system shall        Must
                          process repeated        
                          payment callbacks       
                          safely without          
                          duplicating payment     
                          effects.                

  FR-PAY-09               The system shall not    Must
                          trust a browser         
                          redirect alone as proof 
                          of successful payment.  

  FR-PAY-10               The system shall allow  Must
                          a passenger to view     
                          payment status for      
                          their own bookings.     
  -----------------------------------------------------------------------

### 2.7 User and Role Management

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-USER-01              The system shall allow  Must
                          an administrator to     
                          view user accounts.     

  FR-USER-02              The system shall allow  Must
                          only an administrator   
                          to change a user's      
                          role.                   

  FR-USER-03              The system shall        Must
                          validate role changes   
                          against the supported   
                          roles: `passenger`,     
                          `operator`, and         
                          `admin`.                

  FR-USER-04              The system shall reject Must
                          role-change requests    
                          from passengers and     
                          operators.              

  FR-USER-05              The system shall        Must
                          preserve user and       
                          booking relationships   
                          when a user's role      
                          changes.                
  -----------------------------------------------------------------------

### 2.8 User Interface and Notifications

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-UI-01                The system shall        Must
                          provide responsive      
                          interfaces for desktop, 
                          tablet, and mobile      
                          screens.                

  FR-UI-02                The system shall show   Must
                          clear validation        
                          messages when user      
                          input is invalid.       

  FR-UI-03                The system shall show   Should
                          meaningful success and  
                          failure feedback for    
                          important operations.   

  FR-UI-04                The system shall show   Should
                          loading and empty       
                          states when data is     
                          being fetched or no     
                          result is available.    

  FR-UI-05                The system shall        Must
                          provide                 
                          role-appropriate        
                          navigation and          
                          dashboard views.        
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 3. Non-Functional Requirements (NFR)

Non-functional requirements define the quality attributes and
constraints of the system.

  ------------------------------------------------------------------------
  ID                Category          Requirement        Priority
  ----------------- ----------------- ------------------ -----------------
  NFR-01            Performance       Common pages and   Should
                                      API operations     
                                      should respond     
                                      within an          
                                      acceptable time    
                                      under normal load. 

  NFR-02            Performance       Train search       Must
                                      should use         
                                      appropriate        
                                      database indexes   
                                      for frequently     
                                      searched fields.   

  NFR-03            Security          Passwords must     Must
                                      never be stored as 
                                      plain text.        

  NFR-04            Security          Secrets, database  Must
                                      credentials, and   
                                      payment            
                                      credentials must   
                                      be stored in       
                                      environment        
                                      variables or a     
                                      secure secret      
                                      manager.           

  NFR-05            Security          The backend must   Must
                                      validate and       
                                      sanitize untrusted 
                                      input.             

  NFR-06            Security          Authorization must Must
                                      be enforced by     
                                      backend middleware 
                                      and service-level  
                                      ownership checks.  

  NFR-07            Security          The client must    Must
                                      never be trusted   
                                      to determine a     
                                      user's role, fare, 
                                      booking owner, or  
                                      payment status.    

  NFR-08            Reliability       Payment            Must
                                      verification and   
                                      booking updates    
                                      must handle        
                                      retries and        
                                      repeated callbacks 
                                      safely.            

  NFR-09            Reliability       Seat allocation    Must
                                      must prevent       
                                      conflicting        
                                      confirmed          
                                      reservations under 
                                      concurrent         
                                      requests.          

  NFR-10            Data Integrity    Important          Must
                                      relationships      
                                      between users,     
                                      trains, schedules, 
                                      seats, bookings,   
                                      and payments must  
                                      be validated.      

  NFR-11            Usability         Forms and          Should
                                      workflows should   
                                      use clear labels,  
                                      validation         
                                      messages, and      
                                      understandable     
                                      error feedback.    

  NFR-12            Usability         The booking        Should
                                      process should     
                                      minimize           
                                      unnecessary steps. 

  NFR-13            Maintainability   The backend shall  Must
                                      use a module-based 
                                      architecture with  
                                      route, controller, 
                                      service, and model 
                                      layers.            

  NFR-14            Maintainability   The frontend shall Must
                                      organize           
                                      feature-specific   
                                      code into          
                                      independent        
                                      modules.           

  NFR-15            Maintainability   Shared validation, Should
                                      error handling,    
                                      and reusable UI    
                                      elements should be 
                                      centralized where  
                                      appropriate.       

  NFR-16            Scalability       The system should  Should
                                      support adding new 
                                      railway routes,    
                                      trains, schedules, 
                                      and features       
                                      without            
                                      redesigning the    
                                      whole application. 

  NFR-17            Compatibility     The application    Should
                                      should work on     
                                      current versions   
                                      of major modern    
                                      browsers.          

  NFR-18            Availability      The production     Should
                                      application should 
                                      be deployed using  
                                      reliable hosting   
                                      and database       
                                      services.          

  NFR-19            Observability     The backend should Must
                                      record useful      
                                      operational errors 
                                      without logging    
                                      passwords, tokens, 
                                      or payment         
                                      secrets.           

  NFR-20            Backup            Production         Should
                                      database backups   
                                      should be          
                                      configured         
                                      according to the   
                                      selected database  
                                      hosting plan.      
  ------------------------------------------------------------------------

### 3.1 Security Constraints

-   All protected API endpoints must require authentication.
-   Role checks must be performed on the server, not only by hiding
    frontend controls.
-   A passenger may access only resources they own.
-   Only an administrator may change user roles.
-   Only an operator may perform the confirmed train-management
    operations.
-   Payment success must be based on verified gateway information.
-   Sensitive values must not be committed to source control.
-   Error responses must not expose stack traces or secret configuration
    in production.

### 3.2 Data and Concurrency Constraints

-   A seat is not globally unavailable for every journey; availability
    depends on the selected schedule and journey segment.
-   Two reservations for the same seat conflict when their journey
    segments overlap on the same schedule.
-   Seat holds must expire and must not remain active indefinitely.
-   Booking and seat allocation operations must be protected against
    concurrent requests.
-   If MongoDB transactions are used, the production MongoDB deployment
    must support transactions (for example, a replica set or sharded
    cluster).

------------------------------------------------------------------------

## 4. Business Logic and Rules (BR)

Business rules define the decisions and constraints that govern how
NextRail operates.

### 4.1 User and Role Rules

  -----------------------------------------------------------------------
  ID                                  Business Rule
  ----------------------------------- -----------------------------------
  BR-USER-01                          A public registration always
                                      creates a `passenger` account.

  BR-USER-02                          A user cannot select their own role
                                      during public registration.

  BR-USER-03                          Only an authenticated `admin` can
                                      change user roles.

  BR-USER-04                          The only supported roles are
                                      `passenger`, `operator`, and
                                      `admin`.

  BR-USER-05                          Changing a user's role must not
                                      change the ownership of their
                                      existing bookings or payments.

  BR-USER-06                          The backend must derive the acting
                                      user's identity and role from
                                      verified authentication data, not
                                      request-body values.
  -----------------------------------------------------------------------

### 4.2 Train Management Rules

  -----------------------------------------------------------------------
  ID                                  Business Rule
  ----------------------------------- -----------------------------------
  BR-TRAIN-01                         Only an authenticated `operator`
                                      may create, update, or
                                      delete/deactivate train records
                                      under the confirmed initial
                                      permission model.

  BR-TRAIN-02                         A train must have all required
                                      identifying information before it
                                      can be saved.

  BR-TRAIN-03                         Train identifiers such as train
                                      number should be unique according
                                      to the project's data policy.

  BR-TRAIN-04                         A train referenced by existing
                                      bookings should not be physically
                                      deleted if doing so would break
                                      historical records. It should be
                                      deactivated or soft-deleted.

  BR-TRAIN-05                         The system must validate related
                                      route and schedule references
                                      before making a train available for
                                      booking.
  -----------------------------------------------------------------------

**Permission decision still required:** Whether an operator can modify
or deactivate trains created by another operator has not yet been
finalized. Until decided, the backend must not silently assume
cross-operator access.

### 4.3 Route and Schedule Rules

  -----------------------------------------------------------------------
  ID                                  Business Rule
  ----------------------------------- -----------------------------------
  BR-ROUTE-01                         A route must contain an ordered
                                      list of valid stations.

  BR-ROUTE-02                         The boarding station and
                                      destination station must both
                                      belong to the selected route.

  BR-ROUTE-03                         The boarding station must occur
                                      before the destination station in
                                      the route sequence.

  BR-ROUTE-04                         A schedule must reference a valid
                                      train and route combination.

  BR-ROUTE-05                         A journey must use a valid travel
                                      date and schedule.

  BR-ROUTE-06                         Schedule changes must not silently
                                      invalidate confirmed bookings.
  -----------------------------------------------------------------------

**Permission decision still required:** The role responsible for
creating and maintaining stations, routes, and schedules must be
confirmed before implementing their write endpoints.

### 4.4 Seat Availability Rules

A seat is available only if it has no active hold or confirmed booking
that overlaps the requested journey segment for the same schedule.

For a route with ordered stations, represent a passenger's journey as:

-   `fromSequence`: sequence number of the boarding station.
-   `toSequence`: sequence number of the destination station.

Use a half-open interval:

`[fromSequence, toSequence)`

Two journey segments overlap when:

`A.fromSequence < B.toSequence AND B.fromSequence < A.toSequence`

Both conditions must be true for a conflict.

**Example:**

  -----------------------------------------------------------------------
  Passenger               Journey Segment         Result
  ----------------------- ----------------------- -----------------------
  A                       Station 1 → Station 4   Seat occupied on
                                                  segments 1--3

  B                       Station 4 → Station 7   No overlap with A; seat
                                                  may be reused

  C                       Station 3 → Station 6   Overlaps with A; same
                                                  seat cannot be assigned
  -----------------------------------------------------------------------

Additional rules:

-   Availability must be checked by the backend at the time of
    reservation.
-   The frontend's displayed availability is informational and may
    become outdated.
-   A temporary hold must have an expiry timestamp.
-   Expired holds must be ignored or released before a new allocation is
    finalized.
-   Concurrent booking attempts must not both successfully reserve the
    same conflicting seat segment.

### 4.5 Booking Rules

  -----------------------------------------------------------------------
  ID                                  Business Rule
  ----------------------------------- -----------------------------------
  BR-BOOK-01                          Only an authenticated passenger may
                                      create a passenger booking.

  BR-BOOK-02                          The booking's passenger ID must
                                      come from the verified user
                                      identity, not from an untrusted
                                      client value.

  BR-BOOK-03                          The selected train, schedule,
                                      stations, travel date, and seats
                                      must be valid.

  BR-BOOK-04                          The requested journey must follow
                                      the route's station order.

  BR-BOOK-05                          The server must calculate the final
                                      amount using trusted fare data.

  BR-BOOK-06                          Each booking must receive a unique
                                      reference.

  BR-BOOK-07                          A passenger may view only their own
                                      booking records.

  BR-BOOK-08                          A booking must not be treated as
                                      paid until its payment has been
                                      verified.

  BR-BOOK-09                          Booking cancellation and refund
                                      behavior must follow a defined
                                      cancellation policy.
  -----------------------------------------------------------------------

### 4.6 Payment Rules

  -----------------------------------------------------------------------
  ID                                  Business Rule
  ----------------------------------- -----------------------------------
  BR-PAY-01                           A payment attempt must be linked to
                                      a valid booking.

  BR-PAY-02                           The server must calculate the
                                      amount; it must not trust an amount
                                      submitted by the browser.

  BR-PAY-03                           The server must create and verify
                                      the SSLCommerz transaction using
                                      server-side credentials.

  BR-PAY-04                           The verified transaction amount and
                                      currency must match the expected
                                      booking amount and currency.

  BR-PAY-05                           A successful browser redirect alone
                                      must never mark a booking as paid.

  BR-PAY-06                           Repeated callbacks for the same
                                      transaction must not create
                                      duplicate successful payment
                                      effects.

  BR-PAY-07                           Failed, cancelled, or invalid
                                      transactions must not mark the
                                      booking as paid.

  BR-PAY-08                           Payment status and booking status
                                      are separate concepts and must be
                                      stored/updated consistently.

  BR-PAY-09                           Payment records must retain the
                                      gateway transaction reference
                                      needed for reconciliation.
  -----------------------------------------------------------------------

### 4.7 Ownership and Authorization Rules

  ---------------------------------------------------------------------------------
  Resource / Action                 Passenger           Operator              Admin
  ------------------------ ------------------ ------------------ ------------------
  Search and view public                  Yes                Yes                Yes
  train information                                              

  Create a passenger                      Yes         No, unless         No, unless
  booking                                             separately         separately
                                                       specified          specified

  View own bookings                       Yes                 No         No, unless
                                                                         separately
                                                                          specified

  View another passenger's                 No                 No     Not defined in
  booking                                                             initial scope

  Create train                             No                Yes    Not included in
                                                                 initial permission
                                                                              model

  Update train                             No                Yes    Not included in
                                                                 initial permission
                                                                              model

  Delete/deactivate train                  No                Yes    Not included in
                                                                 initial permission
                                                                              model

  Change user role                         No                 No                Yes

  Manage                          Not defined        Not defined        Not defined
  station/route/schedule                                         
  records                                                        
  ---------------------------------------------------------------------------------

The backend must deny every action that is not explicitly permitted.
Additional administrative access must be specified as a requirement
before implementation.

------------------------------------------------------------------------

## 5. Main System Workflows

### 5.1 Passenger Registration and Login

``` mermaid
flowchart TD
    A[Visitor opens registration] --> B[Submits registration details]
    B --> C{Input valid?}
    C -- No --> D[Return validation errors]
    C -- Yes --> E[Create account with passenger role]
    E --> F[Registration successful]
    F --> G[Passenger logs in]
    G --> H[Verify credentials]
    H --> I{Credentials valid?}
    I -- No --> J[Return authentication error]
    I -- Yes --> K[Issue authentication token]
    K --> L[Access passenger features]
```

### 5.2 Train Search and Booking

``` mermaid
flowchart TD
    A[Passenger enters origin, destination and date] --> B[Search available schedules]
    B --> C{Schedules found?}
    C -- No --> D[Show no results]
    C -- Yes --> E[Passenger selects a schedule]
    E --> F[Load seat availability]
    F --> G[Passenger selects seats]
    G --> H[Backend rechecks seat availability]
    H --> I{Seats available?}
    I -- No --> J[Reject selection and refresh availability]
    I -- Yes --> K[Create temporary seat hold]
    K --> L[Create booking and calculate fare]
    L --> M[Proceed to payment]
```

### 5.3 Payment Verification

``` mermaid
flowchart TD
    A[Passenger starts payment] --> B[Backend creates SSLCommerz session]
    B --> C[Passenger completes gateway flow]
    C --> D[Gateway sends result to backend]
    D --> E[Backend validates transaction with gateway]
    E --> F{Valid and successful?}
    F -- No --> G[Record failed or cancelled result]
    F -- Yes --> H{Amount, currency and booking match?}
    H -- No --> I[Reject payment result and flag for review]
    H -- Yes --> J[Record payment as paid]
    J --> K[Update booking payment status]
    K --> L[Confirm seat allocation]
```

**Implementation note:** The backend should also handle asynchronous or
delayed gateway notifications and retry verification where appropriate.
The exact callback/IPN flow must follow the SSLCommerz integration
documentation. The browser return URL is not the authority for payment
success.

### 5.4 Admin Changes a User Role

``` mermaid
flowchart TD
    A[Admin opens user management] --> B[Selects a user and role]
    B --> C[Submits role-change request]
    C --> D[Backend verifies authentication]
    D --> E{Is requester admin?}
    E -- No --> F[Return forbidden response]
    E -- Yes --> G[Validate requested role]
    G --> H{Role is supported?}
    H -- No --> I[Return validation error]
    H -- Yes --> J[Update user role]
    J --> K[Return success response]
```

------------------------------------------------------------------------

## 6. Data Validation Requirements

The backend must validate at least the following:

  -----------------------------------------------------------------------
  Data                                Validation
  ----------------------------------- -----------------------------------
  Registration                        Required fields, valid email
                                      format, password policy, duplicate
                                      account check

  User role                           Must be one of `passenger`,
                                      `operator`, `admin`

  Train                               Required fields, valid identifiers,
                                      valid references

  Station                             Required name/code and uniqueness
                                      according to data policy

  Route                               Valid station references and
                                      correct station ordering

  Schedule                            Valid train/route references,
                                      date/time values, and schedule
                                      constraints

  Seat selection                      Seat belongs to the selected
                                      train/schedule and is available for
                                      the requested segment

  Booking                             Valid passenger, schedule,
                                      stations, travel date, seats, and
                                      server-calculated fare

  Payment                             Valid booking, transaction
                                      identity, expected amount,
                                      currency, and gateway verification
  -----------------------------------------------------------------------

Client-side validation improves usability, but backend validation is
mandatory.

------------------------------------------------------------------------

## 7. Error Handling Requirements

The API should return consistent error responses.

Example response structure:

``` json
{
  "success": false,
  "message": "The selected seat is no longer available.",
  "errorCode": "SEAT_NOT_AVAILABLE"
}
```

Suggested HTTP status usage:

  -----------------------------------------------------------------------
  Status                  Meaning                 Example
  ----------------------- ----------------------- -----------------------
  200                     Successful request      Data retrieved or
                                                  updated

  201                     Resource created        Booking created

  400                     Invalid input or        Invalid station order
                          business rule violation 

  401                     Unauthenticated         Missing or invalid
                                                  token

  403                     Authenticated but not   Passenger attempts
                          permitted               train creation

  404                     Resource not found      Unknown train or
                                                  booking

  409                     Conflict                Seat segment already
                                                  reserved

  422                     Valid syntax but        Invalid booking
                          invalid business data   combination

  500                     Unexpected server error Unhandled internal
                                                  error
  -----------------------------------------------------------------------

The exact status-code convention may be standardized during
implementation, but responses must remain consistent and must not expose
internal secrets.

------------------------------------------------------------------------

## 8. Acceptance Criteria

The following high-level criteria indicate that the core system
requirements have been met.

  -----------------------------------------------------------------------
  ID                                  Acceptance Criteria
  ----------------------------------- -----------------------------------
  AC-01                               A newly registered public account
                                      always has the `passenger` role.

  AC-02                               A passenger cannot access
                                      operator-only train-management
                                      endpoints.

  AC-03                               An operator can create, update, and
                                      delete/deactivate train records
                                      through authorized endpoints.

  AC-04                               Only an admin can change a user's
                                      role.

  AC-05                               A passenger can search trains using
                                      a valid origin, destination, and
                                      travel date.

  AC-06                               A passenger can create a booking
                                      only when the selected journey and
                                      seats are valid.

  AC-07                               The system prevents overlapping
                                      reservations for the same seat and
                                      schedule.

  AC-08                               A passenger cannot view another
                                      passenger's private booking.

  AC-09                               A booking is marked paid only after
                                      successful server-side SSLCommerz
                                      verification.

  AC-10                               Repeated payment callbacks do not
                                      duplicate successful payment
                                      effects.

  AC-11                               Invalid or unauthorized requests
                                      receive appropriate error
                                      responses.

  AC-12                               The application remains usable on
                                      common desktop and mobile screen
                                      sizes.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 9. Assumptions and Decisions to Confirm

The following points require a project decision. They should not be
silently treated as finalized requirements.

  -----------------------------------------------------------------------
  ID                      Question / Decision     Current Status
  ----------------------- ----------------------- -----------------------
  DEC-01                  Can an operator update  Pending
                          or deactivate trains    
                          created by another      
                          operator?               

  DEC-02                  Which role manages      Pending
                          stations and railway    
                          routes?                 

  DEC-03                  Which role creates and  Pending
                          updates train           
                          schedules?              

  DEC-04                  Will seat holds be      Proposed; duration
                          implemented? If yes,    pending
                          what is the hold        
                          duration?               

  DEC-05                  What is the             Pending
                          cancellation and refund 
                          policy?                 

  DEC-06                  What fare model will be Pending
                          used (fixed fare,       
                          distance-based, or      
                          station-to-station      
                          fare)?                  

  DEC-07                  Can an admin view all   Pending
                          bookings and payments,  
                          or only manage user     
                          roles?                  

  DEC-08                  What exact payment      Confirm before
                          currency and SSLCommerz deployment
                          environment will be     
                          used in production?     

  DEC-09                  What authentication     Confirm in
                          token storage and       implementation design
                          refresh strategy will   
                          be used?                
  -----------------------------------------------------------------------

### 9.1 Recommended Initial Scope

To keep the first release manageable:

-   Implement registration, login, and role-based access.
-   Implement train browsing and search.
-   Implement operator train management.
-   Implement station, route, and schedule data according to the
    permissions agreed by the team.
-   Implement seat availability and booking with server-side conflict
    protection.
-   Integrate SSLCommerz with server-side verification.
-   Implement admin user listing and role changes.
-   Keep cancellation/refund automation and advanced notifications
    outside the first release unless required by the assignment.

------------------------------------------------------------------------

## 10. Requirement Traceability Preparation

Each requirement has a stable ID so it can be connected to
implementation modules and test cases in Document 4.

  -----------------------------------------------------------------------
  Requirement Group       Related NextRail        Example Test Coverage
                          Modules                 
  ----------------------- ----------------------- -----------------------
  Authentication          `auth`, `users`         Registration defaults
                                                  to passenger; invalid
                                                  token rejected

  Train management        `trains`                Operator can create
                                                  train; passenger is
                                                  forbidden

  Stations and routes     `stations`, `routes`    Invalid station order
                                                  rejected

  Schedules               `schedules`             Invalid schedule
                                                  reference rejected

  Seat availability       `seats`                 Overlapping segment
                                                  conflict detected

  Booking                 `bookings`              Passenger can book;
                                                  ownership enforced

  Payment                 `payments`              Invalid gateway
                                                  verification cannot
                                                  mark paid

  Role management         `users`                 Only admin can change
                                                  role
  -----------------------------------------------------------------------

The detailed test cases, expected results, execution status, and full
Requirement Traceability Matrix (RTM) will be maintained in **Document 4
--- Testing Requirements and RTM**.

------------------------------------------------------------------------

## 11. Conclusion

This document defines the expected behavior and quality requirements of
NextRail. Functional requirements describe the services provided to
passengers, operators, and administrators. Non-functional requirements
establish security, reliability, performance, and maintainability
expectations. Business rules define the constraints for roles, train
management, routes, seat allocation, bookings, and SSLCommerz payments.

The requirement IDs in this document should be used consistently in
development tasks and the testing traceability matrix.
