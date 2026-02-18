'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-6 mt-12">
      <div className="max-w-4xl mx-auto text-center space-y-2">
        <p>E-Drive | Chiniot, Pakistan</p>
        <p>Contact: +92 300 1234567</p>
        <p>
          Visit our site:{" "}
          <a
            href="https://example.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            www.e-drive.com
          </a>
        </p>
      </div>
    </footer>
  );
}
