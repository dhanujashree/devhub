function StatCard({ title, value, icon }) {

  const renderIcon = () => {
    // If icon is a string without non-word characters assume it's a material icon name
    if (typeof icon === "string") {
      return <span className="material-icons stat-icon">{icon}</span>;
    }
    return icon;
  };

  return (
    <div className="stat-card">
      <div className="stat-icon-wrap">{renderIcon()}</div>

      <h3 className="stat-title">{title}</h3>

      <p className="stat-value">{value}</p>
    </div>
  );
}

export default StatCard;