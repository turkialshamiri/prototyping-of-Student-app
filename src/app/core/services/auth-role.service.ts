import { Injectable, computed, signal } from '@angular/core';

export type UserRole = 'student' | 'parent';

const ROLE_STORAGE_KEY = 'aam_active_role';

@Injectable({ providedIn: 'root' })
export class AuthRoleService {
  private readonly _role = signal<UserRole>(this.loadInitialRole());

  readonly role = this._role.asReadonly();
  readonly isStudent = computed(() => this._role() === 'student');
  readonly isParent = computed(() => this._role() === 'parent');

  // Explicit permission flags structured for future backend authorization
  readonly canSwitchChildren = computed(() => this._role() === 'parent');
  readonly canAccessFamilyDashboard = computed(() => this._role() === 'parent');
  readonly canSolveHomework = computed(() => this._role() === 'student');
  readonly canSubmitHomework = computed(() => this._role() === 'student');

  readonly roleLabel = computed(() =>
    this._role() === 'parent' ? 'حساب ولي الأمر' : 'حساب الطالب'
  );

  setRole(role: UserRole): void {
    this._role.set(role);
    try {
      sessionStorage.setItem(ROLE_STORAGE_KEY, role);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private loadInitialRole(): UserRole {
    try {
      const saved = sessionStorage.getItem(ROLE_STORAGE_KEY);
      if (saved === 'parent' || saved === 'student') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'student';
  }
}
