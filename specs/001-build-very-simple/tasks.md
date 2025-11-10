# Tasks: UniBite Canteen Menu & Pre-Order Platform

**Input**: Design documents from `/specs/001-build-very-simple/`
**Prerequisites**: plan.md (✓), research.md (✓), data-model.md (✓), contracts/ (✓)

## Execution Flow (main)
```
1. Load plan.md from feature directory
   → ✓ Found: HTML5, CSS3, JavaScript ES6+ vanilla approach
   → ✓ Extract: LocalStorage persistence, frontend-only structure
2. Load optional design documents:
   → ✓ data-model.md: User, MenuItem, Order entities → model tasks
   → ✓ contracts/: Auth, menu, order UI functions → implementation tasks
   → ✓ research.md: Frontend architecture decisions → setup tasks
3. Generate tasks by category:
   → ✓ Setup: project init, file structure, base HTML
   → ✓ Tests: manual testing setup with browser tools
   → ✓ Core: authentication, menu CRUD, cart functionality
   → ✓ Integration: localStorage operations, view switching
   → ✓ Polish: styling, responsive design, error handling
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → Essential testing before implementation
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness:
   → ✓ All user requirements covered
   → ✓ All entities have CRUD operations
   → ✓ Authentication flow complete
9. Return: SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Frontend only**: Files at repository root
- **Structure**: index.html, css/, js/, assets/

## Phase 3.1: Setup
- [x] T001 Create basic project structure (index.html, css/, js/ directories)
- [x] T002 [P] Create main HTML structure in index.html with signup, login, and main app sections
- [x] T003 [P] Create basic CSS stylesheet in css/styles.css for layout and styling
- [x] T004 [P] Create localStorage utility functions in js/storage.js for data persistence

## Phase 3.2: Essential Tests
**Core functionality tests for essential features**
- [x] T005 [P] Create manual testing checklist in tests/manual-testing.md for signup/login flow
- [x] T006 [P] Create browser console testing commands in tests/console-tests.js for data validation
- [x] T007 [P] Create test data initialization script in js/test-data.js for development

## Phase 3.3: Core Implementation (ONLY after tests are ready)
- [ ] T008 [P] Implement user authentication functions in js/auth.js (signup, login, logout)
- [ ] T009 [P] Implement localStorage user management in js/storage.js (saveUser, getUsers, validateCredentials)
- [ ] T010 [P] Create signup form functionality with username, password, role validation
- [ ] T011 [P] Create login form functionality with credential checking and currentUser storage
- [ ] T012 Implement role-based view switching logic in js/app.js (admin vs student views)
- [ ] T013 [P] Implement menu item CRUD functions in js/menu.js (add, edit, delete, list meals)
- [ ] T014 [P] Implement shopping cart functions in js/cart.js (add, remove, view, confirm order)
- [ ] T015 Create admin menu management interface with meal CRUD operations
- [ ] T016 Create student menu display interface with add-to-cart functionality
- [ ] T017 Create cart view interface with item management and order confirmation

## Phase 3.4: Integration
- [ ] T018 Connect authentication system to view switching and localStorage
- [ ] T019 Connect menu management to localStorage persistence
- [ ] T020 Connect cart operations to localStorage and order creation
- [ ] T021 Implement session management and user state persistence
- [ ] T022 Add form validation and error handling throughout the application

## Phase 3.5: Polish
- [ ] T023 [P] Style signup and login forms in css/styles.css for better UX
- [ ] T024 [P] Style admin menu management interface with responsive design
- [ ] T025 [P] Style student menu and cart interface with responsive design
- [ ] T026 [P] Add loading states and user feedback messages
- [ ] T027 [P] Test cross-browser compatibility and mobile responsiveness
- [ ] T028 Run complete manual testing using tests/manual-testing.md
- [ ] T029 Optimize localStorage usage and add data cleanup functions
- [ ] T030 Final integration testing and bug fixes

## Dependencies
- Setup (T001-T004) before everything else
- Tests (T005-T007) before core implementation (T008-T017)
- Authentication (T008-T012) before view switching (T012)
- CRUD functions (T013-T014) before UI implementation (T015-T017)
- Core features before integration (T018-T022)
- Implementation before polish (T023-T030)

## Parallel Example
```
# Launch T008-T011 together (different files):
Task: "Implement user authentication functions in js/auth.js"
Task: "Implement localStorage user management in js/storage.js"
Task: "Create signup form functionality with validation"
Task: "Create login form functionality with credential checking"
```

## Specific Requirements Implementation
Based on user requirements:

### 1. Signup Form (T010)
- Username, password, role (admin/student) fields
- Store user data in localStorage
- Input validation and duplicate checking

### 2. Login Form (T011)
- Check credentials against localStorage users
- Store currentUser in localStorage for session
- Error handling for invalid credentials

### 3. Role-based Views (T012, T015, T016)
- Admin: Menu management interface (CRUD operations)
- Student: Menu display with add-to-cart functionality
- Dynamic view switching based on user role

### 4. Admin Menu Management (T013, T015)
- Add new meals with name, description, price
- Edit existing meals
- Delete meals from menu
- Save all changes to localStorage

### 5. Student Cart System (T014, T016, T017)
- Add meals to cart from menu
- View cart with selected items
- Remove items from cart
- Confirm pre-order and save to localStorage

## Notes
- [P] tasks = different files, no dependencies
- Manual testing approach per constitutional "Essential Testing Only"
- Simple localStorage operations per constitutional "Direct Implementation"
- No external frameworks per constitutional "Simplicity First"

## Task Generation Rules
*Applied during main() execution*

1. **From User Requirements**:
   - Each requirement → specific implementation task
   - Signup/login → authentication tasks
   - Role views → view switching tasks
   - CRUD operations → menu management tasks
   - Cart system → shopping cart tasks

2. **From Data Model**:
   - User entity → authentication and user management tasks
   - MenuItem entity → menu CRUD tasks
   - Order/Cart → shopping cart and order tasks

3. **From Contracts**:
   - Each UI contract → corresponding implementation task
   - Authentication contracts → login/signup tasks
   - Menu contracts → CRUD interface tasks
   - Cart contracts → shopping cart tasks

4. **Ordering**:
   - Setup → Tests → Authentication → CRUD → UI → Integration → Polish
   - localStorage utilities before functions that use them
   - Authentication before role-based features

## Validation Checklist
*GATE: Checked before task execution*

- [x] All user requirements have corresponding tasks
- [x] All entities have CRUD operations covered
- [x] Authentication flow complete (signup, login, logout)
- [x] Role-based access implemented
- [x] Cart functionality fully specified
- [x] localStorage operations for all data persistence
- [x] Manual testing approach defined
- [x] Each task specifies exact file path
- [x] Parallel tasks are truly independent
- [x] Sequential dependencies clearly marked