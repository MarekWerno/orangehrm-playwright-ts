# Test Plan: OrangeHRM End-to-End & API Automation

## 1. Purpose & Strategy
This repository serves as a hands-on QA automation testbed built with **Playwright** and **TypeScript** against the OrangeHRM Enterprise Demo. 

The workflow follows a **manual-first, automation-second** approach:
1. Identify user workflows, role boundaries, and data-table behaviors across modules.
2. Author clear manual test cases with preconditions, steps, and expected outcomes in the backlog below.
3. Translate prioritised manual cases into maintainable Page Object Models (`pages/`) and automated specs (`tests/`).

---

## 2. System Under Test (SUT)
* **Application:** OrangeHRM Open Source Demo (`https://opensource-demo.orangehrmlive.com`)
* **Architecture:** Vue.js frontend backed by RESTful v2 JSON APIs (`/web/index.php/api/v2/...`) and a relational SQL database.
* **User Roles:**
  * **Admin:** Full access to System Users, PIM employee records, and configuration modules.
  * **ESS (Employee Self-Service):** Restricted access (can view/edit personal info and apply for leave, cannot access Admin user management).

---

## 3. Scope & Focus Areas
* **Authentication & Session Reuse:** Persisting role-based sessions via Playwright `storageState`.
* **Data Table Manipulation:** Filtering, searching, row verification, and state updates across dynamic grids (`.oxd-table`).
* **UI + API Hybrid Validation:** Intercepting and asserting backend REST payloads alongside frontend DOM changes.
* **Direct API Testing:** Validating status codes, schemas, and unauthorized access (`401`/`403`) via Playwright's `APIRequestContext`.

---

## 4. Test Case Backlog (Manual -> Automated)

> **Status Key:** `Draft` (Needs manual steps) | `Ready` (Manual steps verified) | `Automated` (Implemented & passing)

### Traceability Matrix

| ID | Module | Layer | Title | Status | Spec File |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Auth | UI / Session | Admin Login & Session Persistence | `Automated` | `tests/auth.setup.ts` |
| **TC-02** | Admin | Hybrid (UI+API) | Filter System Users Table | `Automated` | `tests/admin/user-management.spec.ts` |
| **TC-03** | Auth | UI | Display error message when using invalid login credentials | `Automated` | `tests/auth/login.spec.ts` |
| **TC-04** | Navigation | UI | Display **About** modal from user profile dropdown | `Automated` | `tests/navigation/nagivation.spec.ts` |
| **TC-05** | Navigation | UI | Navigate to **Support** page from user profile dropdown | `Automated` | `tests/navigation/nagivation.spec.ts` |
| **TC-06** | Navigation | UI | Navigate to **Change Password** page from user profile dropdown | `Automated` | `tests/navigation/nagivation.spec.ts` |
| **TC-07** | Navigation |  |  | `Draft` | `TBD` |

<!-- | **TC-03** | PIM | UI | Create & Verify New Employee Record | `Draft` | `tests/pim/employee-list.spec.ts` |
| **TC-04** | API | API | Direct REST Endpoint Validation | `Draft` | `tests/api/orangehrm-internal-api.spec.ts` |
| **TC-05** | RBAC | UI / API | ESS Role Access Restriction | `Draft` | *TBD* | -->

---

### Detailed Test Cases

#### TC-01: Admin Login & Session Persistence
* **Role:** Admin
* **Preconditions:** Unauthenticated user on the login screen (`/web/index.php/auth/login`).
* **Test Data:** Valid Admin username and password.
* **Steps:**
  1. Navigate to `/web/index.php/auth/login`.
  2. Enter valid Admin credentials into the Username and Password fields.
  3. Click **Login**.
* **Expected Result:**
  * User is redirected to the Dashboard, and the `Dashboard` heading is visible.
  * Authenticated browser session state is saved to `playwright/.auth/admin.json`.

---

#### TC-02: Filter System Users Table
* **Role:** Admin
* **Preconditions:** Authenticated as Admin (using saved session state).
* **Test Data:** Username filter: `Admin`
* **Steps:**
  1. Navigate to **Admin > User Management** (`/web/index.php/admin/viewSystemUsers`).
  2. Enter `Admin` in the **Username** search filter field.
  3. Click **Search**.
* **Expected Result:**
  * Backend endpoint `/api/v2/admin/users` responds with HTTP `200` and a non-empty list of records.
  * The System Users table updates to display a matching `Admin` row with status `Enabled`.

---

#### TC-03: Display error message when using invalid login credentials
* **Role:** Admin
* **Preconditions:** Unauthenticated user on the login screen (`/web/index.php/auth/login`).
* **Test Data:** Valid Admin username and invalid password.
* **Steps:**
  1. Navigate to `/web/index.php/auth/login`.
  2. Enter valid Admin Username and invalid Password in their respective fields.
  3. Click **Login**.
* **Expected Result:**
  * Error appears on the login screen and user is not logged in.

---

#### TC-04: Display **About** modal from user profile dropdown
* **Role:** Admin
* **Preconditions:** Authenticated as Admin (using saved session state).
* **Test Data:** None
* **Steps:**
  1. Navigate to `/web/index.php/auth/login`.
  2. Click on user profile dropdown.
  3. Click **About**.  
* **Expected Result:**
  * **About** modal is displayed.

---

#### TC-05: Navigate to **Support** page from user profile dropdown
* **Role:** Admin
* **Preconditions:** Authenticated as Admin (using saved session state).
* **Test Data:** None
* **Steps:**
  1. Navigate to `/web/index.php/auth/login`.
  2. Click on user profile dropdown.
  3. Click **Support**.  
* **Expected Result:**
  * **Support** page is displayed.

---

#### TC-06: Navigate to **Change Password** page from user profile dropdown
* **Role:** Admin
* **Preconditions:** Authenticated as Admin (using saved session state).
* **Test Data:** None
* **Steps:**
  1. Navigate to `/web/index.php/auth/login`.
  2. Click on user profile dropdown.
  3. Click **Change Password**.  
* **Expected Result:**
  * **Update Password** page is displayed.



<!-- Create & Verify New Employee Record
* **Role:** Admin
* **Preconditions:** *(e.g., Logged in as Admin; navigated to PIM > Add Employee)*
* **Test Data:** *(e.g., First Name, Last Name with `<timestamp>`, unique Employee ID)*
* **Steps:**
  1. *(Add step 1)*
  2. *(Add step 2)*
  3. *(Add step 3)*
* **Expected Result:**
  * *(Add expected UI toast, navigation, or table row outcome)*

---

#### TC-04: Direct REST Endpoint Validation
* **Role / Auth:** *(e.g., Admin session state or unauthenticated)*
* **Preconditions:** *(e.g., Valid session cookies or headers available)*
* **Request Details:** *(e.g., HTTP Method, Endpoint URL, Query params / JSON payload)*
* **Steps:**
  1. *(Send request to target endpoint)*
  2. *(Inspect status code and JSON body)*
* **Expected Result:**
  * *(Add expected HTTP status code and JSON schema/field assertions)*

---

#### TC-05: ESS Role Access Restriction
* **Role:** ESS (Employee Self-Service / Standard Employee)
* **Preconditions:** *(e.g., Standard employee account exists; logged in as ESS user)*
* **Test Data:** *(ESS user credentials)*
* **Steps:**
  1. *(Log in as ESS user)*
  2. *(Attempt to access Admin menu item or navigate directly to `/web/index.php/admin/viewSystemUsers`)*
* **Expected Result:**
  * *(Verify Admin module is hidden from navigation and direct URL/API access is blocked)* -->