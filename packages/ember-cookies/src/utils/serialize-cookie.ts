interface Options {
  maxAge?: number | string;
  domain?: string;
  expires?: Date;
  secure?: boolean;
  httpOnly?: boolean;
  path?: string;
  sameSite?: string;
  partitioned?: boolean;
}

export const serializeCookie = (name: string, value: string | unknown, options: Options = {}) => {
  let cookie = `${name}=${value}`;

  if (options.domain) {
    cookie = `${cookie}; domain=${options.domain}`;
  }
  // Not `instanceof`: FastBoot apps run in their own realm, with their own `Date`.
  if (options.expires && Object.prototype.toString.call(options.expires) === '[object Date]') {
    cookie = `${cookie}; expires=${options.expires.toUTCString()}`;
  }
  if (options.maxAge != null && options.maxAge !== '') {
    cookie = `${cookie}; max-age=${options.maxAge}`;
  }
  if (options.secure) {
    cookie = `${cookie}; secure`;
  }
  if (options.httpOnly) {
    cookie = `${cookie}; httpOnly`;
  }
  if (options.path) {
    cookie = `${cookie}; path=${options.path}`;
  }
  if (options.sameSite) {
    cookie = `${cookie}; SameSite=${options.sameSite}`;
  }
  if (options.partitioned) {
    cookie = `${cookie}; Partitioned`;
  }

  return cookie;
};
