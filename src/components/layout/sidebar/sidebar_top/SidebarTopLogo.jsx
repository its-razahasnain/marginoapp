import MarginoLogo from "../../../MarginoLogo";

const SidebarTopLogo = () => {
  return (
    <div className="flex gap-2 min-w-0 items-center">
      <MarginoLogo className="h-7 w-7 shrink-0 object-contain" />
      <h1 className="truncate font-serif text-xl font-semibold leading-none text-white">
        Margino
      </h1>
    </div>
  );
};

export default SidebarTopLogo;
