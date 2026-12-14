export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ message: "Méthode non autorisée" }, { status: 405 });
  }

  let nom = "";
  try {
    const body = await req.json();
    nom = typeof body?.nom === "string" ? body.nom.trim() : "";
  } catch {
    return Response.json({ message: "Requête invalide" }, { status: 400 });
  }

  if (!nom) {
    return Response.json({ message: "Le nom est obligatoire" }, { status: 400 });
  }

  if (nom.length > 100) {
    return Response.json({ message: "Le nom est trop long" }, { status: 400 });
  }

  return Response.json({
    message: `Bienvenue à l'université, ${nom} ! Votre message a été traité dans le Cloud.`,
  });
};
