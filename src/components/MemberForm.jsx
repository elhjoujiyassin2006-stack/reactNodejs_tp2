import { useState, useEffect } from 'react';

function MemberForm({ memberToEdit, onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (memberToEdit) {
      setName(memberToEdit.name);
    } else {
      setName('');
    }
    setError('');
  }, [memberToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Le nom est requis.');
      return;
    }
    onSubmit({ name: name.trim() });
    setName('');
    setError('');
  };

  return (
    <form className="member-form" onSubmit={handleSubmit}>
      {error && <p className="form-error">{error}</p>}
      <div className="form-group">
        <label htmlFor="name">Nom</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Entrez un nom..."
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {memberToEdit ? 'Mettre à jour' : 'Ajouter'}
        </button>
        {memberToEdit && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default MemberForm;
