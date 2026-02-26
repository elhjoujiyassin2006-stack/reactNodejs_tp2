import { useState, useEffect, useCallback } from 'react';
import MemberList from '../components/MemberList';
import MemberForm from '../components/MemberForm';
import {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
} from '../services/api';

function MembersPage() {
  const [members, setMembers] = useState([]);
  const [memberToEdit, setMemberToEdit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchMembers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getMembers();
      if (res.data.status === 'success') {
        setMembers(res.data.result);
      }
    } catch {
      showNotification('Erreur lors du chargement des membres.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  const handleAdd = async (data) => {
    try {
      const res = await createMember(data);
      if (res.data.status === 'success') {
        showNotification('Membre ajouté avec succès !');
        fetchMembers();
      } else {
        showNotification(res.data.message, 'error');
      }
    } catch {
      showNotification("Erreur lors de l'ajout.", 'error');
    }
  };

  const handleUpdate = async (data) => {
    try {
      const res = await updateMember(memberToEdit.id, data);
      if (res.data.status === 'success') {
        showNotification('Membre mis à jour avec succès !');
        setMemberToEdit(null);
        fetchMembers();
      } else {
        showNotification(res.data.message, 'error');
      }
    } catch {
      showNotification('Erreur lors de la mise à jour.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirmer la suppression ?')) return;
    try {
      const res = await deleteMember(id);
      if (res.data.status === 'success') {
        showNotification('Membre supprimé avec succès !');
        fetchMembers();
      } else {
        showNotification(res.data.message, 'error');
      }
    } catch {
      showNotification('Erreur lors de la suppression.', 'error');
    }
  };

  const handleSubmit = (data) => {
    if (memberToEdit) {
      handleUpdate(data);
    } else {
      handleAdd(data);
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1>Gestion des Membres</h1>
        <span className="member-count">{members.length} membre{members.length !== 1 ? 's' : ''}</span>
      </header>

      {/* Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.type === 'success' ? '✅' : '❌'} {notification.msg}
        </div>
      )}

      {/* Form Card */}
      <div className="card">
        <div className="card-title">{memberToEdit ? 'Modifier le membre' : 'Ajouter un membre'}</div>
        <MemberForm
          memberToEdit={memberToEdit}
          onSubmit={handleSubmit}
          onCancel={() => setMemberToEdit(null)}
        />
      </div>

      {/* Table Card */}
      <div className="card">
        <div className="card-title">Liste des membres</div>
        {loading ? (
          <p className="loading">Chargement...</p>
        ) : (
          <MemberList
            members={members}
            onEdit={(m) => setMemberToEdit(m)}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default MembersPage;

