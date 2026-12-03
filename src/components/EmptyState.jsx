// Jab list khali ho to ye dikhta hai. Icon, heading aur text props se aate hain.
const EmptyState = ({ icon: Icon, title, text, children }) => {
  return (
    <div className="my-auto flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 text-[#7E6B96]">
        <Icon size={36} strokeWidth={1.75} />
      </div>
      <h3 className="mb-1.5 text-lg font-bold text-[#1D1B20] sm:text-[20px]">
        {title}
      </h3>
      <p className="text-[13.5px] text-[#7D7787]">{text}</p>
      {children}
    </div>
  );
};

export default EmptyState;