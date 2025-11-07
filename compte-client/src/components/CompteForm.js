import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteForm({ onCompteSubmitted, compteToEdit, onCancelEdit }) {
  // Initialisation de l'état pour stocker les données du formulaire
  const [compte, setCompte] = useState({ solde: '', dateCreation: '', type: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(null);

  // Mettre à jour le formulaire quand compteToEdit change
  useEffect(() => {
    if (compteToEdit) {
      setCompte({
        solde: compteToEdit.solde || '',
        dateCreation: compteToEdit.dateCreation || '',
        type: compteToEdit.type || ''
      });
    }
  }, [compteToEdit]);

  // Gestion des changements dans les champs du formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompte({ ...compte, [name]: value });
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Validation du formulaire
  const validateForm = () => {
    const newErrors = {};

    if (!compte.solde || parseFloat(compte.solde) < 0) {
      newErrors.solde = 'Le solde doit être un nombre positif';
    }

    if (!compte.dateCreation) {
      newErrors.dateCreation = 'La date de création est requise';
    }

    if (!compte.type) {
      newErrors.type = 'Le type de compte est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setCompte({ solde: '', dateCreation: '', type: '' });
    setErrors({});
  };

  // Gestion de l'annulation de l'édition
  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const request = compteToEdit
      ? axios.put(`${API_BASE_URL}/comptes/${compteToEdit.id}`, compte)
      : axios.post(`${API_BASE_URL}/comptes`, compte);

    request
      .then(() => {
        const message = compteToEdit ? 'Compte modifié avec succès' : 'Compte ajouté avec succès';
        setFormSuccess(message);
        setFormError(null);
        resetForm();
        onCompteSubmitted();
        setTimeout(() => setFormSuccess(null), 5000);
      })
      .catch(error => {
        const errorMessage = compteToEdit
          ? 'Erreur lors de la modification du compte'
          : 'Erreur lors de l\'ajout du compte';
        setFormError(`${errorMessage}: ${error.message}`);
        setFormSuccess(null);
        setTimeout(() => setFormError(null), 5000);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="card professional-card">
      <div className="card-header professional-card-header">
        <i className={compteToEdit ? 'bi bi-pencil-square' : 'bi bi-plus-circle'}></i>
        <span>{compteToEdit ? 'Modifier le Compte' : 'Ajouter un Compte'}</span>
      </div>
      <div className="card-body professional-card-body">
        {formError && (
          <div className="professional-alert professional-alert-danger mb-3" role="alert">
            <div className="professional-alert-content">
              <i className="bi bi-exclamation-triangle-fill"></i>
              <span>{formError}</span>
            </div>
            <button 
              type="button" 
              className="professional-alert-close" 
              onClick={() => setFormError(null)}
              aria-label="Fermer"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        )}
        
        {formSuccess && (
          <div className="professional-alert professional-alert-success mb-3" role="alert">
            <div className="professional-alert-content">
              <i className="bi bi-check-circle-fill"></i>
              <span>{formSuccess}</span>
            </div>
            <button 
              type="button" 
              className="professional-alert-close" 
              onClick={() => setFormSuccess(null)}
              aria-label="Fermer"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-4">
              <div className="professional-form-group">
                <label className="professional-form-label">
                  <i className="bi bi-currency-exchange"></i>
                  Solde (DH) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="solde"
                  value={compte.solde}
                  className={`professional-form-control form-control ${errors.solde ? 'is-invalid' : ''}`}
                  onChange={handleChange}
                  placeholder="Ex: 10000.00"
                />
                {errors.solde && <div className="invalid-feedback">{errors.solde}</div>}
              </div>
            </div>
            <div className="col-md-4">
              <div className="professional-form-group">
                <label className="professional-form-label">
                  <i className="bi bi-calendar-event"></i>
                  Date de Création *
                </label>
                <input
                  type="date"
                  name="dateCreation"
                  value={compte.dateCreation}
                  className={`professional-form-control form-control ${errors.dateCreation ? 'is-invalid' : ''}`}
                  onChange={handleChange}
                />
                {errors.dateCreation && <div className="invalid-feedback">{errors.dateCreation}</div>}
              </div>
            </div>
            <div className="col-md-4">
              <div className="professional-form-group">
                <label className="professional-form-label">
                  <i className="bi bi-wallet2"></i>
                  Type de Compte *
                </label>
                <select
                  name="type"
                  value={compte.type}
                  className={`professional-form-control form-select ${errors.type ? 'is-invalid' : ''}`}
                  onChange={handleChange}
                >
                  <option value="">Sélectionner un type</option>
                  <option value="COURANT">Courant</option>
                  <option value="EPARGNE">Épargne</option>
                </select>
                {errors.type && <div className="invalid-feedback">{errors.type}</div>}
              </div>
            </div>
          </div>
          <div className="d-flex gap-2 mt-3">
            <button
              type="submit"
              className={`professional-btn ${compteToEdit ? 'professional-btn-warning' : 'professional-btn-primary'}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  En cours...
                </>
              ) : (
                <>
                  <i className={compteToEdit ? 'bi bi-check-circle' : 'bi bi-plus-circle'}></i>
                  {compteToEdit ? 'Modifier' : 'Ajouter'}
                </>
              )}
            </button>
            {compteToEdit && (
              <button
                type="button"
                className="professional-btn professional-btn-secondary"
                onClick={handleCancel}
              >
                <i className="bi bi-x-circle"></i>
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default CompteForm;