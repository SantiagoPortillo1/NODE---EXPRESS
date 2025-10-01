export interface SignUpDto {
  email: string;
  password: string;
  name: string;
}

export class SignUpValidator {
  static validate(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Validar email
    if (!data.email || typeof data.email !== 'string') {
      errors.push('Email es requerido');
    } else if (!this.isValidEmail(data.email)) {
      errors.push('Email no es válido');
    }

    // Validar password
    if (!data.password || typeof data.password !== 'string') {
      errors.push('Password es requerido');
    } else if (data.password.length < 6) {
      errors.push('Password debe tener al menos 6 caracteres');
    }

    // Validar name
    if (!data.name || typeof data.name !== 'string') {
      errors.push('Nombre es requerido');
    } else if (data.name.trim().length < 2) {
      errors.push('Nombre debe tener al menos 2 caracteres');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}