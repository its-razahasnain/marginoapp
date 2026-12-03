import MarginoLogo from "../../../MarginoLogo";

const SidebarTopLogo = () => {
  return (
    <div className="flex h-full items-center gap-2">
      <MarginoLogo className="h-10" />
      <h1 className="font-serif font-medium text-white text-3xl mt-2 ">
        Margino
      </h1>
    </div>
  );
};

export default SidebarTopLogo;
