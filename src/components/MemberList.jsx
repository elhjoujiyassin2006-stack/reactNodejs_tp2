function MemberList({ members, onEdit, onDelete }) {
  if (members.length === 0) {
    return <p className="empty-msg">Aucun membre trouvé.</p>;
  }

  return (
    <table className="member-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nom</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {members.map((member) => (
          <tr key={member.id}>
            <td><span className="member-id">{member.id}</span></td>
            <td><span className="member-name">{member.name}</span></td>
            <td className="actions">
              <button className="btn btn-edit" onClick={() => onEdit(member)}>
                Modifier
              </button>
              <button className="btn btn-delete" onClick={() => onDelete(member.id)}>
                Supprimer
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MemberList;

