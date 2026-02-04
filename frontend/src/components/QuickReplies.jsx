const QuickReplies = ({ onSelect }) => {
  const options = ["Pricing", "Request Demo", "Contact Support"];

  return (
    <div className="quick-replies">
      {options.map((opt, i) => (
        <button key={i} onClick={() => onSelect(opt)}>
          {opt}
        </button>
      ))}
    </div>
  );
};

export default QuickReplies;
