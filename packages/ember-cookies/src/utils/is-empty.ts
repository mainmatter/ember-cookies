// The same result as `isEmpty` from `@ember/utils` for every value a cookie option can have.
export const isEmpty = (value: unknown) => value === undefined || value === null || value === '';
