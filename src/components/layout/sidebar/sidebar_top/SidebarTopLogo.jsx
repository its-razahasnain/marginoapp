import MarginoLogo from "../../../MarginoLogo";

const SidebarTopLogo = () => {
  return (
    <div className="flex gap-1.5 items-center justify-center">
      <MarginoLogo className="h-10" />
      <h1 className="font-serif font-semibold text-white text-3xl">
        Margino
      </h1>
    </div>
  );
};

export default SidebarTopLogo;
