import React, { useEffect, useState } from "react";
import { getAllReservations, updateReservationStatus as saveReservationStatus } from "../Services/api";

const STATUS_PENDING = 'pending';
const STATUS_CONFIRMED = 'confirmed';
const STATUS_CANCELLED = 'cancelled';
const STATUS_COMPLETED = 'completed';

const STATUS_LABELS = { pending: 'En attente', confirmed: 'Confirmée', cancelled: 'Annulée', completed: 'Terminée' };

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const data = await getAllReservations();
        setReservations(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch reservations:', error);
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await saveReservationStatus(id, newStatus);
      setReservations(prev =>
        prev.map(res =>
          res.id === id ? { ...res, status: newStatus } : res
        )
      );
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Erreur lors de la mise à jour du statut');
    }
  };

  if (loading) return <p>Chargement des réservations…</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Toutes les réservations</h2>
      {reservations.length === 0 ? (
        <p>Aucune réservation.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Client</th>
              <th className="p-2 border">Chambre</th>
              <th className="p-2 border">Arrivée</th>
              <th className="p-2 border">Départ</th>
              <th className="p-2 border">Statut</th>
              <th className="p-2 border">Prix</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res) => (
              <tr key={res.id}>
                <td className="p-2 border">{res.guest_name}</td>
                <td className="p-2 border">{res.room?.title || "N/A"}</td>
                <td className="p-2 border">{new Date(res.check_in).toLocaleDateString("fr-FR")}</td>
                <td className="p-2 border">{new Date(res.check_out).toLocaleDateString("fr-FR")}</td>
                <td className="p-2 border capitalize">{STATUS_LABELS[res.status] || res.status}</td>
                <td className="p-2 border">{Number(res.total_price || 0).toLocaleString("fr-FR")} DHS</td>
                <td className="p-2 border space-x-1">
                  <button
                    style={{
                      padding: '6px 10px',
                      backgroundColor: '#facc15',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      marginRight: '4px',
                    }}
                    onClick={() => updateStatus(res.id, STATUS_PENDING)}
                  >
                    En attente
                  </button>
                  <button
                    style={{
                      padding: '6px 10px',
                      backgroundColor: '#22c55e',
                      color: 'white',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      marginRight: '4px',
                    }}
                    onClick={() => updateStatus(res.id, STATUS_CONFIRMED)}
                  >
                    Confirmer
                  </button>
                  <button
                    style={{
                      padding: '6px 10px',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                      marginRight: '4px',
                    }}
                    onClick={() => updateStatus(res.id, STATUS_CANCELLED)}
                  >
                    Annuler
                  </button>
                  <button
                    style={{
                      padding: '6px 10px',
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      borderRadius: '4px',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                    onClick={() => updateStatus(res.id, STATUS_COMPLETED)}
                  >
                    Terminer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminReservations;
