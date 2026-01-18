import { coordonneeToString } from "../utils/traitementData";

export const tabsDico = {
    utilisateur: {
        columns: ['id','nom','prenom','email','telephone'],
        columnsApi: {
            id: 'utilisateurId',
            nom: 'nom',
            prenom: 'prenom',
            email: 'mail',
            telephone: 'telephone'
        },
        keyColumn: 'id'
    },

    demande: {
        columns: [
            'demande_id',
            'demandeur',
            'date_depart',
            'date_arrivee',
            'addresse_depart',
            'addresse_arrivee',
            'coordonnee_depart',
            'coordonnee_arrivee'
        ],
        columnsApi: {
            demande_id: 'demandeId',
            demandeur: 'demandeur',
            date_depart: 'dateDepart',
            date_arrivee: 'dateArrivee',
            addresse_depart: 'addresseDepart',
            addresse_arrivee: 'addresseArrivee',
            coordonnee_depart: 'coordonneeDepart',
            coordonnee_arrivee: 'coordonneeArrivee'
        },
        keyColumn: 'demande_id',
        traitementData: data =>
            data.map(elem => ({
                ...elem,
                coordonnee_depart: coordonneeToString(elem.coordonnee_depart),
                coordonnee_arrivee: coordonneeToString(elem.coordonnee_arrivee)
            }))
    },
    trajet: {
        columns: [
            'trajet_id',
            'date_depart',
            'date_arrivee',
            'addresse_depart',
            'addresse_arrivee',
            'coordonnee_depart',
            'coordonnee_arrivee',
            'vehicule'
        ],
        columnsApi: {
            trajet_id: 'trajetId',
            date_depart: 'dateDepart',
            date_arrivee: 'dateArrivee',
            addresse_depart: 'addresseDepart',
            addresse_arrivee: 'addresseArrivee',
            coordonnee_depart: 'coordonneeDepart',
            coordonnee_arrivee: 'coordonneeArrivee',
            vehicule: 'vehiculeId'
        },
        keyColumn: 'trajet_id',
        traitementData: data =>
            data.map(elem => ({
                ...elem,
                coordonnee_depart: coordonneeToString(elem.coordonnee_depart),
                coordonnee_arrivee: coordonneeToString(elem.coordonnee_arrivee)
            }))
    },

    vehicule: {
        columns: ['vehicule_id','immatriculation','nb_places_maximum','utilisateur'],
        columnsApi: {
            vehicule_id: 'vehiculeId',
            immatriculation: 'immatriculation',
            nb_places_maximum: 'nbPlaceMax',
            utilisateur: 'utilisateurId'
        },
        keyColumn: 'vehicule_id'
    },

    passager: {
        columns: ['passager_id','trajet','utilisateur_id'],
        columnsApi: {
            passager_id: 'passagerId',
            trajet: 'trajetId',
            utilisateur_id: 'utilisateurId'
        },
        keyColumn: 'passager_id'
    }
};
