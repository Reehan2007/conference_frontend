# TypeScript to JSX Conversion Analysis Report

## Executive Summary

This codebase is a **React TypeScript (TSX)** application for a conference companion tool. Converting to JSX would require removing all TypeScript-specific features and imports used throughout the 74 .tsx files.

---

## 1. File Statistics

- **Total .tsx files**: 74
- **Total .ts files**: 6 (utilities, tests, hooks)
- **TypeScript coverage**: ~92% of all React component files use TypeScript

---

## 2. TypeScript-Specific Features Used

### 2.1 **Type Annotations & Interfaces**
- ✅ Interface definitions for props, context types, and models
- ✅ Type aliases (`type UserRole = "admin" | "user" | "reviewer"`)
- ✅ Discriminated unions for status types (`"pending" | "under_review" | "accepted" | "rejected"`)
- ✅ Function parameter type annotations
- ✅ Return type annotations
- ✅ Generic type parameters

### 2.2 **React-Specific TypeScript Usage**
- ✅ `React.FC<Props>` (Functional Component typing)
- ✅ `React.ReactNode` for props accepting JSX
- ✅ `React.ForwardRef` and ref typing
- ✅ Context typing with `createContext<ContextType | null>()`
- ✅ `React.ButtonHTMLAttributes<HTMLButtonElement>`
- ✅ Generic component props extending native HTML attributes

### 2.3 **Generic Types**
- ✅ `VariantProps<typeof buttonVariants>` (from class-variance-authority)
- ✅ Generic Omit utility type: `Omit<Paper, "id" | "submittedAt" | "status">`
- ✅ Generic state types: `useState<User[] | null>()`
- ✅ Union types in callbacks

### 2.4 **Type Casting & Type Guards**
- ✅ Type assertions via `as const`
- ✅ Nullable type checks and null coalescing

---

## 3. Comprehensive List of All 74 .tsx Files

### Root & Setup Files
```
src/App.tsx
src/main.tsx
```

### Contexts (3 files)
```
src/contexts/AuthContext.tsx
src/contexts/DataContext.tsx
src/contexts/ThemeContext.tsx
```

### Pages (18 files)

**Main Pages:**
```
src/pages/Index.tsx
src/pages/Login.tsx
src/pages/Register.tsx
src/pages/NotFound.tsx
```

**Admin Pages:**
```
src/pages/admin/AdminDashboard.tsx
src/pages/admin/AssignReviewers.tsx
src/pages/admin/ManagePapers.tsx
src/pages/admin/ManageSchedule.tsx
```

**User Pages:**
```
src/pages/user/Conferences.tsx
src/pages/user/MySubmissions.tsx
src/pages/user/SubmitPaper.tsx
src/pages/user/UserDashboard.tsx
src/pages/user/ViewSchedule.tsx
```

**Reviewer Pages:**
```
src/pages/reviewer/ReviewerDashboard.tsx
src/pages/reviewer/ReviewPapers.tsx
```

### Layout (1 file)
```
src/layouts/DashboardLayout.tsx
```

### Components - Business (4 files)
```
src/components/EmptyState.tsx
src/components/NavLink.tsx
src/components/StatCard.tsx
src/components/StatusBadge.tsx
```

### Components - UI Library (50 files)
```
src/components/ui/accordion.tsx
src/components/ui/alert-dialog.tsx
src/components/ui/alert.tsx
src/components/ui/aspect-ratio.tsx
src/components/ui/avatar.tsx
src/components/ui/badge.tsx
src/components/ui/breadcrumb.tsx
src/components/ui/button.tsx
src/components/ui/calendar.tsx
src/components/ui/card.tsx
src/components/ui/carousel.tsx
src/components/ui/chart.tsx
src/components/ui/checkbox.tsx
src/components/ui/collapsible.tsx
src/components/ui/command.tsx
src/components/ui/context-menu.tsx
src/components/ui/dialog.tsx
src/components/ui/drawer.tsx
src/components/ui/dropdown-menu.tsx
src/components/ui/form.tsx
src/components/ui/hover-card.tsx
src/components/ui/input-otp.tsx
src/components/ui/input.tsx
src/components/ui/label.tsx
src/components/ui/menubar.tsx
src/components/ui/navigation-menu.tsx
src/components/ui/pagination.tsx
src/components/ui/popover.tsx
src/components/ui/progress.tsx
src/components/ui/radio-group.tsx
src/components/ui/resizable.tsx
src/components/ui/scroll-area.tsx
src/components/ui/select.tsx
src/components/ui/separator.tsx
src/components/ui/sheet.tsx
src/components/ui/sidebar.tsx
src/components/ui/skeleton.tsx
src/components/ui/slider.tsx
src/components/ui/sonner.tsx
src/components/ui/switch.tsx
src/components/ui/table.tsx
src/components/ui/tabs.tsx
src/components/ui/textarea.tsx
src/components/ui/toast.tsx
src/components/ui/toaster.tsx
src/components/ui/toggle-group.tsx
src/components/ui/toggle.tsx
src/components/ui/tooltip.tsx
```

### Hooks (1 file)
```
src/hooks/use-mobile.tsx
```

---

## 4. TypeScript Pattern Examples from Codebase

### Pattern 1: Interface-Based Props (StatCard.tsx)
```typescript
interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "destructive";
}

export function StatCard({ title, value, change, icon, variant = "default" }: StatCardProps) {
  // Component body
}
```

**JSX Equivalent (loses type safety):**
```javascript
export function StatCard({ title, value, change, icon, variant = "default" }) {
  // Component body
}
```

### Pattern 2: Context Typing (AuthContext.tsx)
```typescript
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Provider implementation
};
```

**Changes needed for JSX:**
- Remove `<AuthContextType | null>` generic
- Remove `React.FC<{ children: React.ReactNode }>` type annotation
- No type guarantees on context consumer

### Pattern 3: Generic Component Extending HTML (button.tsx)
```typescript
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
```

**Changes needed for JSX:**
- Remove `ButtonProps` interface
- Remove `React.forwardRef<HTMLButtonElement, ButtonProps>` generic types
- Remove type on `ref` parameter

### Pattern 4: Hook with State Typing (use-mobile.tsx)
```typescript
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    // Implementation
  }, []);

  return !!isMobile;
}
```

**Changes needed for JSX:**
- Remove `<boolean | undefined>` generic on useState
- No type inference on `isMobile`

### Pattern 5: Discriminated Unions (DataContext.tsx)
```typescript
export interface Paper {
  id: string;
  title: string;
  status: "pending" | "under_review" | "accepted" | "rejected";
  authorId: string;
  // ... more fields
}

const updatePaperStatus = useCallback((id: string, status: Paper["status"]) => {
  // Implementation
}, []);
```

**Changes needed for JSX:**
- Remove interface definition
- Remove type annotation on `status` parameter
- No constrained values

---

## 5. Breaking Changes Required for Conversion

### Critical Changes

| # | TypeScript Feature | Impact | Required Action |
|---|-------------------|--------|-----------------|
| 1 | Interface definitions | Build-time checking lost | Remove all `interface` declarations |
| 2 | Type annotations | All prop validation removed | Remove all `: Type` syntax |
| 3 | Generic types | No compile-time polymorphism | Remove all `<T>` type parameters |
| 4 | `React.FC<Props>` | Component signature unclear | Use plain functions, add JSDoc comments |
| 5 | Context typing | No type-safe context consumers | Remove `createContext<Type>()` |
| 6 | Forward refs | Type safety lost | Remove `React.forwardRef<Type>()` |
| 7 | Type guards | No runtime validation | Need runtime checks instead |
| 8 | Union types | String values not constrained | Risk of invalid runtime values |
| 9 | Omit/Pick utilities | Type reshaping impossible | Remove generic utility types |
| 10 | `as const` assertions | No type narrowing | Remove all type assertions |

### Dependencies Affected

The following packages provide TypeScript-specific utilities that would need adjustments:
- `@radix-ui/react-slot` - exports TypeScript-typed components
- `class-variance-authority` - provides `VariantProps<T>` generic
- `@tanstack/react-query` - heavily typed QueryClient
- `react-router-dom` - provides typed navigation utilities
- `@hookform/resolvers` - form validation with TypeScript types

---

## 6. Detailed Conversion Checklist

### File-by-File Changes Required

#### Root Files
- [ ] **App.tsx** → Rename to `App.jsx`, remove `React.ReactNode` types from `ProtectedRoute`/`AuthRoute`
- [ ] **main.tsx** → Rename to `main.jsx`

#### Contexts (3 files)
- [ ] **AuthContext.tsx** → Remove `User`, `UserRole`, `AuthContextType` interfaces; remove `React.FC<>` typing
- [ ] **DataContext.tsx** → Remove `Paper`, `Review`, `ScheduleItem`, `Conference`, `DataContextType` interfaces
- [ ] **ThemeContext.tsx** → Remove theme type definitions

#### Pages (18 files)
- [ ] Remove TypeScript types from all page components
- [ ] Convert `export default function PageName()` signatures
- [ ] Remove prop interface definitions

#### Components (54 files)
- [ ] All business components: Remove prop interfaces
- [ ] All UI components: Remove `React.forwardRef<>` generics and interface definitions
- [ ] Remove `VariantProps` usage

#### Hooks (1 file)
- [ ] **use-mobile.tsx** → Remove `<boolean | undefined>` type

#### Config Files (JSON remains unchanged)
- [ ] tsconfig.json → Still needed for build (convert to jsconfig.json if desired)
- [ ] vite.config.ts → Keep or convert to .js
- [ ] tailwind.config.ts → Keep or convert to .js

---

## 7. Sample Conversion Examples

### Example 1: Simple Component
**Before (TypeScript):**
```typescript
// StatCard.tsx
interface StatCardProps {
  title: string;
  value: string | number;
}

export function StatCard({ title, value }: StatCardProps) {
  return <div>{title}: {value}</div>;
}
```

**After (JSX):**
```javascript
// StatCard.jsx
export function StatCard({ title, value }) {
  return <div>{title}: {value}</div>;
}
```

### Example 2: Context
**Before (TypeScript):**
```typescript
interface UserType { id: string; name: string; }
interface AuthContextType { user: UserType | null; }

const AuthContext = createContext<AuthContextType | null>(null);
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserType | null>(null);
  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
};
```

**After (JSX):**
```javascript
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
};
```

### Example 3: ForwardRef Component
**Before (TypeScript):**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, ...props }, ref) => (
    <button ref={ref} className={`btn-${variant}`} {...props} />
  )
);
```

**After (JSX):**
```javascript
const Button = React.forwardRef(
  ({ variant, ...props }, ref) => (
    <button ref={ref} className={`btn-${variant}`} {...props} />
  )
);
```

---

## 8. Potential Risks & Loss of Benefits

### What Will Be Lost

1. **Compile-time Type Checking**
   - Invalid prop types won't be caught until runtime
   - Risk of undefined errors in production

2. **IntelliSense & IDE Support**
   - No autocomplete for component props
   - No "go-to-definition" for types
   - Reduced developer productivity

3. **Refactoring Safety**
   - Cannot reliably rename properties across components
   - Breaking changes won't be detected automatically
   - Hard to find all usages of a type

4. **Self-Documenting Code**
   - Props aren't explicitly typed
   - Function signatures are less clear
   - Need extensive JSDoc comments as alternatives

5. **Context Safety**
   - `useContext()` returns `unknown` type
   - Must cast or trust consumers use it correctly
   - No guarantee of context Provider presence

### Migration Costs

- **Developer time**: ~2-4 days for code conversion
- **Testing**: Increased need for unit/integration tests
- **Documentation**: Need comprehensive JSDoc comments
- **Runtime errors**: More errors caught in QA/production
- **Onboarding**: New developers less protected by types

---

## 9. Summary Table

| Aspect | Current (TypeScript) | After Conversion (JSX) |
|--------|----------------------|----------------------|
| File count to rename | 74 tsx → jsx | ✓ All renamed |
| Type safety | ✅ Compile-time | ❌ None until runtime |
| IDE Support | ✅ Full IntelliSense | ⚠️ Basic only |
| API Documentation | ✅ Through interfaces | ⚠️ JSDoc needed |
| Refactoring | ✅ Safe automated | ⚠️ Manual + risky |
| Bundle size | 📦 ~100% | 📦 -0-5% (type erasure) |
| Runtime performance | ✅ No difference | ✅ No difference |
| Learning curve | Moderate | Lower for JS devs |

---

## 10. Recommendation

**Not Recommended** for the following reasons:

1. **74 component files** represent substantial TypeScript usage
2. **Type system provides significant value** for maintainability
3. **Migration effort** (~2-4 days) doesn't justify benefits
4. **Loss of IDE support** directly impacts developer productivity
5. **Modern tooling** makes TypeScript as fast as pure JavaScript

**Better alternatives:**
- If seeking to reduce complexity: Focus on specific problematic areas
- If seeking smaller bundle: Tree-shaking is more effective than removing types
- If team doesn't know TypeScript: Invest in training rather than reverting

---

## 11. All 74 .tsx Files - Complete List with Relative Paths

```
src/App.tsx
src/main.tsx
src/contexts/AuthContext.tsx
src/contexts/DataContext.tsx
src/contexts/ThemeContext.tsx
src/layouts/DashboardLayout.tsx
src/pages/Conferences.tsx
src/pages/Index.tsx
src/pages/Login.tsx
src/pages/NotFound.tsx
src/pages/Register.tsx
src/pages/admin/AdminDashboard.tsx
src/pages/admin/AssignReviewers.tsx
src/pages/admin/ManagePapers.tsx
src/pages/admin/ManageSchedule.tsx
src/pages/reviewer/ReviewPapers.tsx
src/pages/reviewer/ReviewerDashboard.tsx
src/pages/user/Conferences.tsx
src/pages/user/MySubmissions.tsx
src/pages/user/SubmitPaper.tsx
src/pages/user/UserDashboard.tsx
src/pages/user/ViewSchedule.tsx
src/components/EmptyState.tsx
src/components/NavLink.tsx
src/components/StatCard.tsx
src/components/StatusBadge.tsx
src/components/ui/accordion.tsx
src/components/ui/alert-dialog.tsx
src/components/ui/alert.tsx
src/components/ui/aspect-ratio.tsx
src/components/ui/avatar.tsx
src/components/ui/badge.tsx
src/components/ui/breadcrumb.tsx
src/components/ui/button.tsx
src/components/ui/calendar.tsx
src/components/ui/card.tsx
src/components/ui/carousel.tsx
src/components/ui/chart.tsx
src/components/ui/checkbox.tsx
src/components/ui/collapsible.tsx
src/components/ui/command.tsx
src/components/ui/context-menu.tsx
src/components/ui/dialog.tsx
src/components/ui/drawer.tsx
src/components/ui/dropdown-menu.tsx
src/components/ui/form.tsx
src/components/ui/hover-card.tsx
src/components/ui/input-otp.tsx
src/components/ui/input.tsx
src/components/ui/label.tsx
src/components/ui/menubar.tsx
src/components/ui/navigation-menu.tsx
src/components/ui/pagination.tsx
src/components/ui/popover.tsx
src/components/ui/progress.tsx
src/components/ui/radio-group.tsx
src/components/ui/resizable.tsx
src/components/ui/scroll-area.tsx
src/components/ui/select.tsx
src/components/ui/separator.tsx
src/components/ui/sheet.tsx
src/components/ui/sidebar.tsx
src/components/ui/skeleton.tsx
src/components/ui/slider.tsx
src/components/ui/sonner.tsx
src/components/ui/switch.tsx
src/components/ui/table.tsx
src/components/ui/tabs.tsx
src/components/ui/textarea.tsx
src/components/ui/toast.tsx
src/components/ui/toaster.tsx
src/components/ui/toggle-group.tsx
src/components/ui/toggle.tsx
src/components/ui/tooltip.tsx
src/hooks/use-mobile.tsx
```

---

**Generated**: April 5, 2026  
**Analysis Tool Version**: 1.0  
**Codebase**: Conference Companion App - TypeScript/React
