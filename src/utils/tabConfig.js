import { coordonneeToString } from "../utils/traitementData";

export const tabsDico = {
    utilisateur: {
        columns: ['id','nom','prenom','email','telephone'],
        columnsToSend: ['id','nom','prenom','email','telephone'],
        keyColumn:'id'
    },
    demande: {
        columns: ['demande_id','demandeur','date_depart','date_arrivee','addresse_depart','addresse_arrivee','coordonnee_depart','coordonnee_arrivee'],
        columnsToSend:['demandeId','demandeur','dateDepart','dateArrivee','addresseDepart','addresseArrivee','coordonneeDepart','coordonneeArrivee'],
        keyColumn:'demande_id',
        traitementData: data=>
          data.map(elem=>({
            ...elem,
            coordonnee_depart: coordonneeToString(elem.coordonnee_depart),
            coordonnee_arrivee: coordonneeToString(elem.coordonnee_arrivee)
          })
        )
    },
    trajet: {
        columns: ['trajet_id','date_depart','date_arrivee','addresse_depart','addresse_arrivee','coordonnee_depart','coordonnee_arrivee'],
        columnsToSend:['trajetId','dateDepart','dateArrivee','addresseDepart','addresseArrivee','coordonneeDepart','coordonneeArrivee'],
        keyColumn:'trajet_id',
        traitementData: data=>
          data.map(elem=>({
            ...elem,
            coordonnee_depart: coordonneeToString(elem.coordonnee_depart),
            coordonnee_arrivee: coordonneeToString(elem.coordonnee_arrivee)
          })
        )
    },
    vehicule: {
        columns: ['vehicule_id','immatriculation','nb_places_maximum','utilisateur'],
        columnsToSend:['vehicule_id','immatriculation','nbPlaceMax','utilisateurId'],
        keyColumn:'vehicule_id'
    },
    passager: {
        columns:['passager_id','trajet','utilisateur_id'],
        columnsToSend:['passagerId','trajetId','utilisateurId'],
        keyColumn:'passager_id'
    }
}