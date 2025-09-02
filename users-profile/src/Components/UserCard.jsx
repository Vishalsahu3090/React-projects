import "./UserCard.css";

export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-card-header">
        <img
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
          className="user-avatar"
        />
        <div>
          <h2 className="user-name">
            {user.firstName} {user.lastName}
          </h2>
          <p className="user-role">{user.role}</p>
        </div>
      </div>

      <div className="user-card-body">
        <div className="user-info">
          <span>📧</span>
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </div>
        <div className="user-info">
          <span>📞</span>
          <a href={`tel:${user.phone}`}>{user.phone}</a>
        </div>
        <div className="user-info">
          <span>📍</span>
          <span>
            {user.address?.address}, {user.address?.city}, {user.address?.stateCode}
          </span>
        </div>
        <div className="user-info">
          <span>🏢</span>
          <span>
            {user.company?.title} @ {user.company?.name}
          </span>
        </div>
      </div>
    </div>
  );
}
