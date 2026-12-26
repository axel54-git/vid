import { useMemo } from 'react';
import { AD_CONFIG } from '../data/platforms';

interface AdSlotProps {
  slotNumber: number;
}

/**
 * Renders each 300x250 third-party ad unit inside its own isolated iframe
 * document so multiple instances of the global `atOptions` + `invoke.js`
 * script do not overwrite each other or disrupt React's DOM.
 */
export function AdSlot({ slotNumber }: AdSlotProps) {
  const srcDoc = useMemo(() => {
    const configJson = JSON.stringify({
      key: AD_CONFIG.key,
      format: 'iframe',
      height: AD_CONFIG.height,
      width: AD_CONFIG.width,
      params: {},
    });

    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 300px;
        height: 250px;
        overflow: hidden;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script type="text/javascript">
      atOptions = ${configJson};
    </script>
    <script type="text/javascript" src="${AD_CONFIG.scriptUrl}"></script>
  </body>
</html>`;
  }, []);

  return (
    <div
      className="w-[300px] h-[250px] max-w-full bg-[#0f172a] rounded-lg border border-[#334155] flex items-center justify-center overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.1)] shrink-0"
      aria-label={`Advertisement ${slotNumber}`}
    >
      <iframe
        title={`Advertisement slot ${slotNumber}`}
        srcDoc={srcDoc}
        width={AD_CONFIG.width}
        height={AD_CONFIG.height}
        loading="lazy"
        scrolling="no"
        className="w-[300px] h-[250px] border-0 block"
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}
