export interface RefreshTokenDto {
  refreshToken: string;
}

export class RefreshTokenValidator {
  static validate(data: any): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!data.refreshToken || typeof data.refreshToken !== 'string') {
      errors.push('Refresh token es requerido');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}