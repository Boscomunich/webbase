import { SendEmail } from "./send-email";

export function Navbar() {
  return (
    <div className="flex justify-between items-center h-[77px] w-screen px-4 py-3  bg-transparent fixed top-0 backdrop-blur-md z-50">
      <div className="flex items-center">
        <img src="/webBase-logo.svg" alt="Logo" className="h-16 w-16" />
        <span className="ml-2 text-white text-lg font-semibold">WebBase</span>
      </div>
      <div className="mr-4">
        <SendEmail />
      </div>
    </div>
  );
}
