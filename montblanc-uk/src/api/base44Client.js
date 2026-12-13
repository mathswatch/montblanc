// Replaces the Base44 SDK. The public site now shows its built-in default
// content (see src/lib/contentDefaults.js and the DEFAULT_* arrays in components),
// and enquiries are posted to the /api/lead serverless function.
const empty = () => Promise.resolve([]);

const entities = new Proxy({}, {
  get: (_t, name) => {
    if (name === "Lead") {
      return {
        list: empty,
        filter: empty,
        create: async (data) => {
          const res = await fetch("/api/lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error("Lead submit failed");
          return res.json();
        },
      };
    }
    return { list: empty, filter: empty };
  },
});

export const base44 = { entities };
