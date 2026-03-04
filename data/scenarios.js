// ============================================================
// scenarios.js — Loader central
// Pour ajouter un scénario : ajouter son code dans SCENARIO_CODES
// et créer le dossier correspondant dans /scenarios/
// ============================================================

const SCENARIO_CODES = ["11234"];

window.ScenariosDB = {
  async load(code) {
    if (!SCENARIO_CODES.includes(code)) return null;
    try {
      const [pMod, v1Mod, v2Mod, v3Mod] = await Promise.all([
        import(`../scenarios/${code}/personnages.js`),
        import(`../scenarios/${code}/v1.js`),
        import(`../scenarios/${code}/v2.js`),
        import(`../scenarios/${code}/v3.js`),
      ]);
      return {
        code,
        personnages: pMod.default,
        versions: [v1Mod.default, v2Mod.default, v3Mod.default]
      };
    } catch (e) {
      console.error("Erreur chargement scénario:", e);
      return null;
    }
  },
  isValid(code) {
    return SCENARIO_CODES.includes(code);
  }
};
