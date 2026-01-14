export interface commande{
    nom : string;
    couleur : string;
    typeSac : string;
    details : string;
    illustrationUrl : Blob;
    userId : Number;
}

enum StatutDevis {
  DEMANDE_ENVOYEE = "DEMANDE_ENVOYEE"
}

export interface commandeResponse extends commande{
  id: number;
  prixDevis: number;
  imageUrl: string;        
  lienDevisPdf: string;    
  devisValide: boolean;
  status: StatutDevis | string; 
  information: string;
}

