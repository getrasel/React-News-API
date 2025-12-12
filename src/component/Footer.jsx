import { Logo } from "./header/Logo";

export default function Footer() {
  return (
    <div className="bgcolor">
      <div className="flex items-center text-white py-5 justify-between gap-4 w-320 mx-auto">
        <Logo />
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe, id.
        </p>
      </div>
    </div>
  );
}
