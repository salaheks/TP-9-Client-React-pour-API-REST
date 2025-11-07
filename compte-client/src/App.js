import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';
import API_BASE_URL from './config';
import './App.css';

function App() {
  const [comptes, setComptes] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [compteToEdit, setCompteToEdit] = useState(null);

  const fetchComptes = () => {
    axios.get(`${API_BASE_URL}/comptes`)
      .then(response => {
        setComptes(response.data);
        setError(null);
      })
      .catch(error => setError(`Erreur lors du chargement des comptes: ${error.message}`));
  };

  useEffect(() => {
    fetchComptes();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce compte ?')) {
      axios.delete(`${API_BASE_URL}/comptes/${id}`)
        .then(() => {
          fetchComptes();
          setSuccess('Compte supprimé avec succès');
          setError(null);
          setTimeout(() => setSuccess(null), 5000);
        })
        .catch(error => {
          setError(`Erreur lors de la suppression: ${error.message}`);
          setSuccess(null);
        });
    }
  };

  const handleEdit = (compte) => {
    setCompteToEdit(compte);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompteSubmitted = () => {
    fetchComptes();
    setCompteToEdit(null);
  };

  return (
    <div className="app-container">
      <nav className="navbar navbar-dark professional-navbar">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-bank"></i>
            Gestion des Comptes Bancaires
          </span>
        </div>
      </nav>

      <div className="container">
        {error && (
          <div className="professional-alert professional-alert-danger" role="alert">
            <div className="professional-alert-content">
              <i className="bi bi-exclamation-triangle-fill"></i>
              <span>{error}</span>
            </div>
            <button 
              type="button" 
              className="professional-alert-close" 
              onClick={() => setError(null)}
              aria-label="Fermer"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        )}
        
        {success && (
          <div className="professional-alert professional-alert-success" role="alert">
            <div className="professional-alert-content">
              <i className="bi bi-check-circle-fill"></i>
              <span>{success}</span>
            </div>
            <button 
              type="button" 
              className="professional-alert-close" 
              onClick={() => setSuccess(null)}
              aria-label="Fermer"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        )}

        <div className="row">
          <div className="col-md-12">
            <CompteForm
              onCompteSubmitted={handleCompteSubmitted}
              compteToEdit={compteToEdit}
              onCancelEdit={() => setCompteToEdit(null)}
            />
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-md-12">
            <CompteList
              comptes={comptes}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;