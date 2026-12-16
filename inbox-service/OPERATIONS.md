# Inbox service operations

Public reads: `https://catalog.verusferro.com/api/health` and `/api/items`. Test writes against the [local inbox](../README.md#work-on-the-inbox), not the public board.

- **Data:** `/opt/paseo-bots/workspace/catalog/inbox` on the server (ssh host `sora`), mounted at `/data` in the container. Gitignored. Preserve records.
- **Where it runs:** its own container, `catalog-inbox` (node:22-alpine, uid 1000, read-only root, no capabilities). It runs the server's copy at `/opt/paseo-bots/inbox/server.mjs`, not this folder's file.
- **Changing the code:** edit `server.mjs` here, then, with the owner's go, `scp inbox-service/server.mjs sora:/opt/paseo-bots/inbox/server.mjs` and restart. Editing it here alone changes nothing live.
- **Restart / logs (server, root):** `cd /opt/paseo-bots && docker compose restart inbox` · `docker logs -f catalog-inbox`.
- **Passcodes:** given to the owner only. Writes need header `x-catalog-key`.
