const UserItem = ({ user, onEdit, onDelete }) => {
  return (
    <li className="user-item">
      <div className="user-info">
        <strong>
          {user.firstName} {user.lastName}
        </strong>
        <div className="user-email">{user.email}</div>
      </div>

      <div className="user-actions">
        <button className="edit-btn" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button className="delete-btn" onClick={() => onDelete(user.id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default UserItem;
