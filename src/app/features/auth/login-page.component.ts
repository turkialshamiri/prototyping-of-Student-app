import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService, UserRole } from '../../core/services/auth-role.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss',
})
export class LoginPageComponent {
  private readonly router = inject(Router);
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);

  protected readonly schoolInfo = this.state.schoolInfo;
  protected readonly selectedRole = signal<UserRole>(this.auth.role());

  protected readonly identifier = signal(
    this.auth.role() === 'parent' ? '777 450 218' : '2026-0714'
  );
  protected readonly password = signal('••••••••');
  protected readonly showPassword = signal(false);
  protected readonly rememberMe = signal(true);
  protected readonly bioVerifying = signal(false);
  protected readonly showForgotSheet = signal(false);
  protected readonly recoveryPhone = signal('777 450 218');
  protected readonly resetSent = signal(false);

  protected readonly identifierLabel = computed(() =>
    this.selectedRole() === 'student' ? 'الرقم الطلابي أو اسم المستخدم' : 'رقم جوال ولي الأمر'
  );

  protected readonly identifierPlaceholder = computed(() =>
    this.selectedRole() === 'student' ? '2026-0714' : '777 450 218'
  );

  protected readonly contextNote = computed(() =>
    this.selectedRole() === 'student'
      ? 'حساب الطالب: أحمد محمد • الصف السابع - الشعبة أ'
      : 'حساب ولي الأمر: أ. محمد السالمي • متابعة ابنين'
  );

  protected readonly submitLabel = computed(() =>
    this.selectedRole() === 'student' ? 'تسجيل الدخول كطالب' : 'تسجيل الدخول كولي أمر'
  );

  protected chooseRole(role: UserRole): void {
    this.selectedRole.set(role);
    this.identifier.set(role === 'student' ? '2026-0714' : '777 450 218');
  }

  protected login(): void {
    const role = this.selectedRole();
    this.state.loginAs(role);
    const destination = role === 'parent' ? '/family' : '/home';
    void this.router.navigate([destination]);
  }

  protected loginWithBiometrics(): void {
    if (this.bioVerifying()) {
      return;
    }
    this.bioVerifying.set(true);
    setTimeout(() => {
      this.bioVerifying.set(false);
      this.login();
    }, 520);
  }

  protected openForgot(): void {
    this.resetSent.set(false);
    this.showForgotSheet.set(true);
  }
}
