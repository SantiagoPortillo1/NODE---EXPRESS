export interface SignInDto {
  email: string;
  password: string;
}

export class SignInValidator {
  static validate(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Validar email
    if (!data.email || typeof data.email !== 'string') {
      errors.push('Email es requerido');
    }

    // Validar password
    if (!data.password || typeof data.password !== 'string') {
      errors.push('Password es requerido');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}