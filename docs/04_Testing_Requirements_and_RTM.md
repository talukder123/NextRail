# NextRail

## Testing Requirements & Requirement Traceability Matrix (RTM)

**Document:** 04 --- Testing Requirements and RTM\
**Project:** NextRail\
**Version:** 1.0\
**Status:** Draft for development and testing

------------------------------------------------------------------------

## 1. Introduction

### 1.1 Purpose

This document defines the testing strategy, test levels, test cases,
expected results, and Requirement Traceability Matrix (RTM) for
NextRail. It helps the team verify that the implemented system satisfies
the requirements defined in:

1.  Document 1 --- Project Overview
2.  Document 2 --- System Design and Architecture
3.  Document 3 --- Functional Requirements, Non-Functional Requirements,
    and Business Logic

### 1.2 Testing Objectives

-   Verify that each implemented feature behaves according to its
    requirements.
-   Verify role-based access control on the backend.
-   Verify that passengers cannot access other passengers' private
    records.
-   Verify that seat allocation prevents overlapping reservations.
-   Verify that SSLCommerz payment results are verified securely.
-   Identify defects before deployment.
-   Maintain traceability from requirements to test cases.

### 1.3 Testing Scope

**In scope**

-   Authentication and user roles
-   Train browsing, search, and operator train management
-   Station, route, and schedule validation
-   Seat availability and reservation
-   Booking creation and ownership
-   SSLCommerz payment integration and verification
-   Admin role management
-   API validation, error handling, and responsive UI
-   Security, reliability, and concurrency checks

**Out of scope unless added to the approved requirements**

-   Real railway operational control systems
-   Actual train location tracking
-   Automated refund processing
-   SMS/email notification delivery
-   Production load certification beyond the project's available test
    environment

------------------------------------------------------------------------

## 2. Testing Strategy

NextRail will use a layered testing strategy.

  -----------------------------------------------------------------------
  Test Level              Purpose                 Example
  ----------------------- ----------------------- -----------------------
  Unit Testing            Verify an individual    Validate station order
                          function or module in   or seat-overlap
                          isolation.              calculation.

  Integration Testing     Verify that multiple    Booking service creates
                          modules work together.  a booking and reserves
                                                  seats.

  API Testing             Verify HTTP endpoints,  Passenger receives 403
                          authentication,         when calling train
                          authorization,          creation endpoint.
                          validation, and         
                          responses.              

  System Testing          Verify complete user    Passenger searches,
                          workflows across        selects seats, books,
                          frontend and backend.   and pays.

  UI Testing              Verify visible          Search form validation
                          interface behavior and  and mobile layout.
                          responsiveness.         

  Security Testing        Verify authentication,  Passenger cannot change
                          authorization,          a user's role.
                          ownership, and input    
                          handling.               

  Performance Testing     Evaluate response time  Concurrent train
                          and behavior under      searches and seat
                          expected load.          booking requests.

  User Acceptance Testing Confirm the system      Passenger and operator
                          meets agreed user       complete their main
                          expectations.           workflows.
  -----------------------------------------------------------------------

### 2.1 Suggested Tools

The team may select tools based on the final implementation.

  Area                             Suggested Tool
  -------------------------------- --------------------------------
  Backend unit/integration tests   Jest or Vitest
  HTTP/API tests                   Supertest
  Frontend component tests         React Testing Library
  Browser end-to-end tests         Playwright
  API manual testing               Postman
  Load testing                     k6 or Apache JMeter
  Defect tracking                  GitHub Issues or project board
  Version control                  Git and GitHub

The selected tools and versions should be recorded in the project README
or development setup guide.

------------------------------------------------------------------------

## 3. Test Environment and Test Data

### 3.1 Environments

  -----------------------------------------------------------------------
  Environment             Purpose                 Data
  ----------------------- ----------------------- -----------------------
  Local Development       Developer testing       Seeded sample data
                          during implementation   

  Test/Staging            Integration, system,    Dedicated
                          and acceptance testing  non-production database

  Production              Live application        Real user and
                                                  transaction data
  -----------------------------------------------------------------------

Never run destructive test cases against production data.

### 3.2 Sample Test Accounts

Use dedicated test accounts. Do not use real users' credentials.

  -----------------------------------------------------------------------
  Account                 Role                    Purpose
  ----------------------- ----------------------- -----------------------
  `passenger_test`        passenger               Search, booking,
                                                  payment, ownership
                                                  tests

  `operator_test`         operator                Train management tests

  `admin_test`            admin                   User and role
                                                  management tests

  `passenger_test_2`      passenger               Cross-user access and
                                                  booking ownership tests
  -----------------------------------------------------------------------

Test passwords and tokens must be kept out of source control and public
documentation.

### 3.3 Sample Railway Data

Use clearly identified sample records, for example:

-   A sample train with a unique test train number
-   A route containing at least four ordered stations
-   A schedule for a future test date
-   Multiple seats for the sample train
-   Fare data for multiple journey segments
-   A passenger booking with unpaid status
-   A passenger booking with verified paid status

Use test-mode SSLCommerz credentials and gateway-supported test
transactions where available.

------------------------------------------------------------------------

## 4. Test Case Format

Each test case should include:

  Field                   Description
  ----------------------- -----------------------------------
  Test Case ID            Unique test identifier
  Requirement ID          Related FR, NFR, or BR identifier
  Module                  Feature/module under test
  Preconditions           Required state before execution
  Test Steps              Actions performed by tester
  Expected Result         Correct system behavior
  Priority                Critical, High, Medium, or Low
  Status                  Not Run, Pass, Fail, Blocked
  Actual Result / Notes   Recorded after execution

**Priority definitions**

-   **Critical:** Failure may cause unauthorized access, incorrect
    payment state, double booking, or major data loss.
-   **High:** Failure blocks an important user workflow.
-   **Medium:** Failure affects a secondary feature or usability.
-   **Low:** Minor visual or non-blocking issue.

------------------------------------------------------------------------

## 5. Functional Test Cases

### 5.1 Authentication and Account Management

  -----------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario  Expected Result   Priority
  -------------- -------------- -------------- ----------------- --------------
  TC-AUTH-01     FR-AUTH-01,    Register a new Account is        High
                 FR-AUTH-02     account with   created with      
                                valid          `passenger` role. 
                                information.                     

  TC-AUTH-02     FR-AUTH-02,    Attempt to     Client-supplied   Critical
                 BR-USER-02     submit `admin` role is ignored   
                                or `operator`  or rejected;      
                                as the         account cannot    
                                registration   self-assign a     
                                role.          privileged role.  

  TC-AUTH-03     FR-AUTH-03     Log in using   Authentication    High
                                valid          succeeds and the  
                                credentials.   user receives the 
                                               expected          
                                               authenticated     
                                               state.            

  TC-AUTH-04     FR-AUTH-03     Log in using   Login is rejected High
                                an incorrect   with a safe error 
                                password.      message.          

  TC-AUTH-05     FR-AUTH-06     Call a         API returns 401   Critical
                                protected      Unauthorized.     
                                endpoint                         
                                without a                        
                                token.                           

  TC-AUTH-06     FR-AUTH-06     Call a         API returns 401   Critical
                                protected      Unauthorized.     
                                endpoint using                   
                                an invalid or                    
                                expired token.                   

  TC-AUTH-07     FR-AUTH-07,    Attempt a      API returns 403   Critical
                 NFR-06         protected      Forbidden.        
                                action with a                    
                                valid token                      
                                but                              
                                insufficient                     
                                role.                            
  -----------------------------------------------------------------------------

### 5.2 Train Management

  ---------------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario       Expected Result  Priority
  -------------- -------------- ------------------- ---------------- --------------
  TC-TRAIN-01    FR-TRAIN-01    Open the train      Public train     High
                                listing as a        information is   
                                visitor.            displayed.       

  TC-TRAIN-02    FR-TRAIN-02    Search with valid   Matching         High
                                origin,             schedules are    
                                destination, and    returned.        
                                travel date.                         

  TC-TRAIN-03    FR-TRAIN-02    Search using an     Validation       Medium
                                invalid or          message or empty 
                                incomplete journey. result is        
                                                    returned         
                                                    appropriately.   

  TC-TRAIN-04    FR-TRAIN-04    Create a train as   Train record is  High
                                an operator with    created.         
                                valid data.                          

  TC-TRAIN-05    FR-TRAIN-05    Update an existing  Permitted train  High
                                train as an         fields are       
                                operator.           updated.         

  TC-TRAIN-06    FR-TRAIN-06,   Delete/deactivate a Historical       Critical
                 BR-TRAIN-04    train referenced by relationships    
                                historical          remain valid;    
                                bookings.           record is        
                                                    deactivated or   
                                                    protected from   
                                                    destructive      
                                                    deletion.        

  TC-TRAIN-07    FR-TRAIN-08    Attempt train       API returns 403  Critical
                                creation as a       and no train is  
                                passenger.          created.         

  TC-TRAIN-08    FR-TRAIN-07    Submit a train with Validation fails High
                                missing required    and no invalid   
                                fields.             record is saved. 
  ---------------------------------------------------------------------------------

### 5.3 Stations, Routes, and Schedules

  ------------------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario            Expected       Priority
                                                         Result         
  -------------- -------------- ------------------------ -------------- --------------
  TC-ROUTE-01    FR-ROUTE-01    Retrieve station         Valid station  Medium
                                information.             records are    
                                                         returned.      

  TC-ROUTE-02    FR-ROUTE-02,   Create or validate a     Route station  High
                 BR-ROUTE-01    route with ordered valid sequence is    
                                stations.                accepted.      

  TC-ROUTE-03    FR-ROUTE-05,   Select a destination     Journey is     Critical
                 BR-ROUTE-03    that occurs before the   rejected.      
                                boarding station.                       

  TC-ROUTE-04    FR-ROUTE-03,   Create or validate a     Schedule is    High
                 BR-ROUTE-04    schedule with an invalid rejected.      
                                train reference.                        

  TC-ROUTE-05    BR-ROUTE-06    Modify schedule data     Existing       Critical
                                associated with          confirmed      
                                confirmed bookings.      bookings are   
                                                         not silently   
                                                         invalidated.   

  TC-ROUTE-06    Permission     Attempt                  API denies the High
                 decision       station/route/schedule   action until   
                                write action using an    the permission 
                                unapproved role.         policy is      
                                                         defined and    
                                                         authorized.    
  ------------------------------------------------------------------------------------

### 5.4 Seat Availability and Reservation

  -----------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario     Expected       Priority
                                                  Result         
  -------------- -------------- ----------------- -------------- --------------
  TC-SEAT-01     FR-SEAT-01     View availability Correct        High
                                for a valid       available      
                                schedule and      seats are      
                                journey segment.  displayed.     

  TC-SEAT-02     FR-SEAT-02     Select an         Seat selection Medium
                                available seat.   is accepted    
                                                  for the        
                                                  current UI     
                                                  state.         

  TC-SEAT-03     FR-SEAT-03, BR Reserve the same  The second     Critical
                 seat overlap   seat for two      conflicting    
                 rule           overlapping       reservation is 
                                segments on the   rejected.      
                                same schedule.                   

  TC-SEAT-04     BR seat        Reserve the same  Both           High
                 overlap rule   seat for          reservations   
                                non-overlapping   may be         
                                consecutive       accepted if    
                                segments.         all other      
                                                  conditions are 
                                                  valid.         

  TC-SEAT-05     FR-SEAT-06     Attempt to        Backend        Critical
                                reserve a seat    recheck        
                                after another     rejects the    
                                user has taken    stale          
                                it.               selection.     

  TC-SEAT-06     FR-SEAT-04,    Allow a temporary Expired hold   High
                 FR-SEAT-05     seat hold to      no longer      
                                expire, then      blocks the     
                                request the seat  seat.          
                                again.                           

  TC-SEAT-07     NFR-09         Send concurrent   At most one    Critical
                                requests for the  conflicting    
                                same seat and     reservation    
                                overlapping       succeeds.      
                                segment.                         
  -----------------------------------------------------------------------------

### 5.5 Booking Management

  --------------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario   Expected Result     Priority
  -------------- -------------- --------------- ------------------- --------------
  TC-BOOK-01     FR-BOOK-01     Create a        Booking is created  High
                                booking as an   and linked to the   
                                authenticated   authenticated       
                                passenger with  passenger.          
                                valid data.                         

  TC-BOOK-02     FR-BOOK-03,    Submit a        Server-calculated   Critical
                 BR-BOOK-05     manipulated     fare is used;       
                                fare from the   client amount is    
                                browser.        not trusted.        

  TC-BOOK-03     FR-BOOK-04     Create multiple Each booking        High
                                valid bookings. receives a unique   
                                                reference.          

  TC-BOOK-04     FR-BOOK-05     View bookings   Only the owner's    Critical
                                as the booking  bookings are        
                                owner.          returned.           

  TC-BOOK-05     FR-BOOK-07,    Passenger A     Access is denied or Critical
                 BR-BOOK-07     attempts to     resource is         
                                retrieve        returned as not     
                                Passenger B's   found; private data 
                                booking by      is not disclosed.   
                                changing the                        
                                ID.                                 

  TC-BOOK-06     FR-BOOK-08     Attempt         Conflicting booking Critical
                                duplicate       is rejected.        
                                booking of the                      
                                same seat and                       
                                overlapping                         
                                segment.                            

  TC-BOOK-07     FR-BOOK-09     Request         System applies the  Medium; policy
                                cancellation    approved            pending
                                where           cancellation        
                                cancellation is policy.             
                                enabled.                            
  --------------------------------------------------------------------------------

### 5.6 SSLCommerz Payment

  -------------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario  Expected Result     Priority
  -------------- -------------- -------------- ------------------- --------------
  TC-PAY-01      FR-PAY-01,     Start payment  Backend creates a   High
                 FR-PAY-02      for an         valid gateway       
                                eligible       session.            
                                booking.                           

  TC-PAY-02      FR-PAY-04,     Complete a     Backend verifies    Critical
                 BR-PAY-03      valid test     the transaction and 
                                payment and    records the         
                                submit gateway successful payment. 
                                result.                            

  TC-PAY-03      FR-PAY-05,     Submit a       Verification fails; Critical
                 BR-PAY-04      transaction    booking is not      
                                with an        marked paid.        
                                incorrect                          
                                amount.                            

  TC-PAY-04      FR-PAY-05,     Submit a       Verification fails; Critical
                 BR-PAY-04      transaction    booking is not      
                                with an        marked paid.        
                                incorrect                          
                                currency.                          

  TC-PAY-05      FR-PAY-09,     Open the       Booking remains     Critical
                 BR-PAY-05      success return unpaid.             
                                URL without a                      
                                valid verified                     
                                transaction.                       

  TC-PAY-06      FR-PAY-07      Complete a     Payment is recorded High
                                failed or      as                  
                                cancelled test failed/cancelled;   
                                payment.       booking is not      
                                               marked paid.        

  TC-PAY-07      FR-PAY-08,     Send the same  Payment effects are Critical
                 BR-PAY-06      valid callback idempotent; no      
                                more than      duplicate           
                                once.          successful          
                                               transaction is      
                                               created.            

  TC-PAY-08      FR-PAY-10      Passenger      Correct payment     High
                                views payment  status is           
                                status for     displayed.          
                                their own                          
                                booking.                           

  TC-PAY-09      NFR-04         Inspect source Private gateway     Critical
                                code and       credentials are not 
                                client bundle  exposed.            
                                for payment                        
                                secrets.                           
  -------------------------------------------------------------------------------

### 5.7 User and Role Management

  ---------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario  Expected Result Priority
  -------------- -------------- -------------- --------------- --------------
  TC-USER-01     FR-USER-01     Open user      Authorized user High
                                listing as     list is         
                                admin.         displayed.      

  TC-USER-02     FR-USER-02,    Change a       Role is updated Critical
                 BR-USER-03     passenger's    to a supported  
                                role as admin. role.           

  TC-USER-03     FR-USER-04     Attempt role   API returns     Critical
                                change as      403; role       
                                passenger.     remains         
                                               unchanged.      

  TC-USER-04     FR-USER-04     Attempt role   API returns     Critical
                                change as      403; role       
                                operator.      remains         
                                               unchanged.      

  TC-USER-05     FR-USER-03     Submit an      Validation      High
                                unsupported    fails; role     
                                role value.    remains         
                                               unchanged.      

  TC-USER-06     FR-USER-05,    Change a       Existing        High
                 BR-USER-05     user's role    booking         
                                who already    ownership and   
                                has bookings.  payment         
                                               relationships   
                                               remain          
                                               unchanged.      
  ---------------------------------------------------------------------------

------------------------------------------------------------------------

## 6. Non-Functional Test Cases

  ------------------------------------------------------------------------------
  Test ID        Requirement ID Test Scenario    Expected Result  Priority
  -------------- -------------- ---------------- ---------------- --------------
  TC-NFR-01      NFR-01         Measure common   Results meet the Medium
                                API response     performance      
                                times under      target agreed by 
                                normal test      the team.        
                                load.                             

  TC-NFR-02      NFR-02         Inspect query    Frequently       Medium
                                plans or         searched fields  
                                database indexes use suitable     
                                for train        indexes where    
                                search.          appropriate.     

  TC-NFR-03      NFR-03         Inspect stored   Passwords are    Critical
                                account          securely hashed; 
                                credentials.     no plain-text    
                                                 passwords exist. 

  TC-NFR-04      NFR-04         Review           No private       Critical
                                repository and   secrets are      
                                deployed client  committed or     
                                bundle for       exposed.         
                                secrets.                          

  TC-NFR-05      NFR-05         Submit malformed Input is         High
                                and unexpected   validated;       
                                input to API     application does 
                                endpoints.       not crash or     
                                                 execute unsafe   
                                                 operations.      

  TC-NFR-06      NFR-06, NFR-07 Attempt          Backend denies   Critical
                                unauthorized     the operation.   
                                role and                          
                                ownership                         
                                operations.                       

  TC-NFR-07      NFR-08         Retry payment    Payment state    Critical
                                callbacks and    remains          
                                verification     consistent and   
                                requests.        duplicate        
                                                 effects are      
                                                 prevented.       

  TC-NFR-08      NFR-09         Run concurrent   No conflicting   Critical
                                conflicting seat confirmed        
                                reservations.    reservations are 
                                                 created.         

  TC-NFR-09      NFR-11, NFR-12 Ask              Main actions are Medium
                                representative   understandable   
                                users to         and can be       
                                complete the     completed        
                                booking flow.    without          
                                                 confusing        
                                                 errors.          

  TC-NFR-10      NFR-13, NFR-14 Review code      Backend and      Medium
                                organization.    frontend follow  
                                                 the agreed       
                                                 module-based     
                                                 architecture.    

  TC-NFR-11      NFR-17         Test the         Core workflows   Medium
                                application in   work             
                                supported modern consistently.    
                                browsers.                         

  TC-NFR-12      NFR-19         Trigger          Useful           High
                                controlled       diagnostic       
                                server errors    information is   
                                and inspect      recorded without 
                                logs.            secrets.         

  TC-NFR-13      NFR-20         Verify database  Backup process   Medium
                                backup           is configured    
                                configuration    and recovery     
                                and recovery     steps are        
                                procedure.       documented.      
  ------------------------------------------------------------------------------

------------------------------------------------------------------------

## 7. API Authorization Test Matrix

The following matrix checks the confirmed initial permissions. "Not
defined" means the team must finalize the policy before enabling the
write operation.

  ------------------------------------------------------------------------------------
  API Operation                        Passenger           Operator              Admin
  --------------------------- ------------------ ------------------ ------------------
  View public trains                       Allow              Allow              Allow

  Search train schedules                   Allow              Allow              Allow

  Create train                              Deny              Allow    Not included in
                                                                    initial permission
                                                                                 model

  Update train                              Deny              Allow    Not included in
                                                                    initial permission
                                                                                 model

  Delete/deactivate train                   Deny              Allow    Not included in
                                                                    initial permission
                                                                                 model

  Create passenger booking                 Allow               Deny        Deny unless
                                                                            separately
                                                                             specified

  View own bookings                        Allow     Not applicable     Not applicable

  View another passenger's                  Deny               Deny        Not defined
  booking                                                           

  Change user role                          Deny               Deny              Allow

  Manage                             Not defined        Not defined        Not defined
  stations/routes/schedules                                         
  ------------------------------------------------------------------------------------

Every API permission must be tested at the backend, even if the frontend
hides the related button or page.

------------------------------------------------------------------------

## 8. Requirement Traceability Matrix (RTM)

The RTM links requirements to test cases. A requirement is considered
covered when its associated test cases have been designed and executed
with recorded results.

  -----------------------------------------------------------------------
  Requirement ID / Group  Related Test Cases      Coverage
  ----------------------- ----------------------- -----------------------
  FR-AUTH-01 to           TC-AUTH-01 to           Planned
  FR-AUTH-07              TC-AUTH-07              

  FR-TRAIN-01 to          TC-TRAIN-01 to          Planned
  FR-TRAIN-08             TC-TRAIN-08             

  FR-ROUTE-01 to          TC-ROUTE-01 to          Planned
  FR-ROUTE-06             TC-ROUTE-06             

  FR-SEAT-01 to           TC-SEAT-01 to           Planned
  FR-SEAT-06              TC-SEAT-07              

  FR-BOOK-01 to           TC-BOOK-01 to           Planned
  FR-BOOK-09              TC-BOOK-07              

  FR-PAY-01 to FR-PAY-10  TC-PAY-01 to TC-PAY-09  Planned

  FR-USER-01 to           TC-USER-01 to           Planned
  FR-USER-05              TC-USER-06              

  FR-UI-01 to FR-UI-05    TC-NFR-09, TC-NFR-11    Partial
                          and UI test cases to be 
                          added                   

  NFR-01 to NFR-20        TC-NFR-01 to TC-NFR-13  Planned

  BR-USER-01 to           TC-AUTH-01, TC-AUTH-02, Planned
  BR-USER-06              TC-USER-02 to           
                          TC-USER-06              

  BR-TRAIN-01 to          TC-TRAIN-04 to          Planned
  BR-TRAIN-05             TC-TRAIN-08             

  BR-ROUTE-01 to          TC-ROUTE-01 to          Planned
  BR-ROUTE-06             TC-ROUTE-06             

  Seat overlap business   TC-SEAT-03 to           Planned
  rules                   TC-SEAT-07              

  BR-BOOK-01 to           TC-BOOK-01 to           Planned
  BR-BOOK-09              TC-BOOK-07              

  BR-PAY-01 to BR-PAY-09  TC-PAY-01 to TC-PAY-09  Planned
  -----------------------------------------------------------------------

**Coverage status definitions**

-   **Planned:** Test cases are defined but have not necessarily been
    executed.
-   **Partial:** Some related behaviors have test cases; additional
    cases are still required.
-   **Covered:** All identified requirement behaviors have mapped test
    cases.
-   **Passed:** All mapped test cases have been executed successfully.
-   **Failed:** One or more mapped test cases failed.

Do not report a requirement as passed merely because a test case has
been written.

------------------------------------------------------------------------

## 9. Defect Management

Each discovered defect should be recorded with:

-   Defect ID
-   Short title and description
-   Related requirement and test case IDs
-   Steps to reproduce
-   Expected result
-   Actual result
-   Severity and priority
-   Screenshot, log, or API response where useful
-   Assigned developer
-   Current status
-   Resolution and retest result

Suggested defect statuses:

`New → Assigned → In Progress → Fixed → Retest → Closed`

If retesting fails, return the defect to `In Progress`.

### 9.1 Severity Levels

  -----------------------------------------------------------------------
  Severity                            Meaning
  ----------------------------------- -----------------------------------
  Critical                            Security breach, unauthorized
                                      access, incorrect paid status,
                                      double booking, or major data
                                      corruption

  High                                Core feature is unavailable or
                                      produces materially incorrect
                                      results

  Medium                              Feature works with limitations or a
                                      workaround exists

  Low                                 Minor visual or usability defect
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 10. Entry and Exit Criteria

### 10.1 Entry Criteria

Testing may begin when:

-   Requirements for the feature are reviewed.
-   The relevant module is implemented in a testable build.
-   The test environment is available.
-   Required test data and accounts are prepared.
-   External gateway test credentials are configured for payment
    testing.
-   The test cases and expected results are reviewed.

### 10.2 Exit Criteria

A testing cycle may be considered complete when:

-   All planned critical and high-priority test cases have been
    executed.
-   No unresolved critical defects remain.
-   High-severity defects are resolved or formally accepted by the
    project team.
-   Payment verification and seat-conflict tests pass.
-   Role and ownership authorization tests pass.
-   Failed tests are documented and retested after fixes.
-   Test results and known limitations are recorded.

------------------------------------------------------------------------

## 11. Test Execution Record

Use this table during actual testing. Do not fill in Pass/Fail until a
test has been executed.

  --------------------------------------------------------------------------------
  Test Case ID  Build /    Tester     Execution   Actual     Status     Defect ID
                Version               Date        Result                
  ------------- ---------- ---------- ----------- ---------- ---------- ----------
  TC-AUTH-01    ---        ---        ---         ---        Not Run    ---

  TC-TRAIN-04   ---        ---        ---         ---        Not Run    ---

  TC-SEAT-03    ---        ---        ---         ---        Not Run    ---

  TC-BOOK-05    ---        ---        ---         ---        Not Run    ---

  TC-PAY-02     ---        ---        ---         ---        Not Run    ---

  TC-USER-02    ---        ---        ---         ---        Not Run    ---
  --------------------------------------------------------------------------------

Duplicate or extend rows as the test suite grows.

------------------------------------------------------------------------

## 12. Release Readiness Checklist

-   [ ] All critical authentication and authorization tests pass.
-   [ ] Passenger booking ownership tests pass.
-   [ ] Seat overlap and concurrent reservation tests pass.
-   [ ] SSLCommerz server-side verification tests pass.
-   [ ] Repeated payment callback tests pass.
-   [ ] No private secrets are exposed in source control or client
    bundles.
-   [ ] Important validation and error-handling tests pass.
-   [ ] Responsive UI checks are completed.
-   [ ] Known defects and limitations are documented.
-   [ ] Production environment variables are configured securely.
-   [ ] Database backup and recovery arrangements are reviewed.
-   [ ] Deployment smoke tests are completed.

------------------------------------------------------------------------

## 13. Conclusion

This document provides the testing plan and RTM for NextRail. It
connects the requirements to concrete test scenarios and defines how
results and defects should be recorded. The team should update test
execution statuses as implementation progresses and should add new test
cases whenever requirements or business rules change.
