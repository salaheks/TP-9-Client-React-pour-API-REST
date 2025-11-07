import React from 'react';

function CompteList({ comptes, onDelete, onEdit }) {
  if (comptes.length === 0) {
    return (
      <div className="card professional-card">
        <div className="card-body">
          <div className="empty-state">
            <i className="bi bi-inbox empty-state-icon"></i>
            <h2 className="empty-state-title">Liste des Comptes</h2>
            <p className="empty-state-text">Aucun compte disponible. Ajoutez votre premier compte ci-dessus.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card professional-card">
      <div className="card-header professional-card-header">
        <i className="bi bi-list-ul"></i>
        <span>Liste des Comptes</span>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table professional-table mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Solde</th>
                <th>Date de Création</th>
                <th>Type</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {comptes.map(compte => (
                <tr key={compte.id}>
                  <td className="fw-bold" style={{ color: 'var(--primary-color)' }}>#{compte.id}</td>
                  <td className="fw-bold" style={{ fontSize: '0.9375rem', color: 'var(--primary-color)' }}>
                    {parseFloat(compte.solde).toLocaleString('fr-MA', {
                      style: 'currency',
                      currency: 'MAD'
                    })}
                  </td>
                  <td>
                    <i className="bi bi-calendar3 me-2" style={{ color: '#64748b' }}></i>
                    {new Date(compte.dateCreation).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </td>
                  <td>
                    <span className={`professional-badge ${compte.type === 'COURANT' ? 'professional-badge-info' : 'professional-badge-success'}`}>
                      <i className={`bi ${compte.type === 'COURANT' ? 'bi-wallet' : 'bi-piggy-bank'} me-1`}></i>
                      {compte.type}
                    </span>
                  </td>
                  <td className="text-center">
                    <button
                      className="professional-btn professional-btn-outline professional-btn-outline-primary me-2"
                      onClick={() => onEdit(compte)}
                      title="Modifier"
                    >
                      <i className="bi bi-pencil"></i>
                      Modifier
                    </button>
                    <button
                      className="professional-btn professional-btn-outline professional-btn-outline-danger"
                      onClick={() => onDelete(compte.id)}
                      title="Supprimer"
                    >
                      <i className="bi bi-trash"></i>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card-footer professional-card-footer">
        <i className="bi bi-info-circle me-2"></i>
        Total: <strong>{comptes.length}</strong> compte{comptes.length > 1 ? 's' : ''}
      </div>
    </div>
  );
}

export default CompteList;