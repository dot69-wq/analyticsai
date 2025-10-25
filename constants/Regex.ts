// Email Validation Regex
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Include # and other characters you want to allow
//export const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&#]{8,}$/;

export const passwordRegex =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
