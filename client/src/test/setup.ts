import '@testing-library/jest-dom';

// jsdom does not implement IntersectionObserver — provide a no-op stub
const mockIntersectionObserver = vi.fn(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));
Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: mockIntersectionObserver,
});

// react-pdf needs browser graphics APIs (DOMMatrix, canvas) that jsdom lacks, so
// PDFs are not rendered in tests.
vi.mock('react-pdf', () => ({
  Document: () => null,
  Page: () => null,
  pdfjs: { GlobalWorkerOptions: {} },
}));
