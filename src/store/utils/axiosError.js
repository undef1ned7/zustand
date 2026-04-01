import axios from "axios";

/**
 * Отмена через AbortController (axios + fetch).
 * @param {unknown} error
 * @returns {boolean}
 */
export function isCanceledError(error) {
  return (
    axios.isCancel?.(error) === true ||
    error?.code === "ERR_CANCELED" ||
    error?.name === "CanceledError"
  );
}

/**
 * Текст ошибки для UI / логов (axios и прочие).
 * @param {unknown} error
 * @param {string} [fallback]
 * @returns {string}
 */
export function getRequestErrorMessage(error, fallback = "Произошла ошибка") {
  if (isCanceledError(error)) return "";
  const data = error?.response?.data;
  if (typeof data === "string") return data;
  if (data && typeof data === "object") {
    const detail = data.detail ?? data.message ?? data.error;
    if (typeof detail === "string") return detail;
  }
  if (typeof error?.message === "string" && error.message) return error.message;
  return fallback;
}
