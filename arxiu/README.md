# Codines vota

Portal públic: https://onacodinenca.github.io/eleccions/arxiu/

El directe original (`../index.html`, `../obs.html`, `../xarxes.html`) no es modifica. El portal l'incrusta i continua utilitzant el Google Sheets existent. No s'arxiven automàticament les dades del directe: cal revisar i incorporar el resultat definitiu a `dades.json`.

## Manteniment

- `elections`: data ISO (AAAA-MM-DD) i tipus de convocatòria. Una convocatòria sense fitxa queda marcada com a pendent.
- `results`: una fitxa per data i tipus; cens, votants, blancs, nuls, percentatge publicat, llista `parties` amb nom, vots i regidors; font, URL i notes. `null` significa desconegut; no substituir per 0. La font de candidatures pot ser `partyUrl`.
- `participation`: un registre per data, tipus, hora (`HH:MM`, `final` o `null`), percentatge, font, estat i URL opcional. Conservar registres de fonts diferents, identificant discrepàncies.
- `archive`: data, títol, font i URL de cada document o àudio.

Per publicar una nova convocatòria, afegir-la a `elections` i incorporar les fitxes i registres a les llistes corresponents. No cal modificar el codi de la pàgina. GitHub Pages ha de publicar la branca main des de l'arrel.

## Control editorial

Comprovar sempre el municipi, el cens, l'hora i el denominador. Quan sigui possible verificar que vots a candidatures + blancs + nuls = votants. Els resultats parcials o agrupats han de portar nota. No fusionar sigles històriques sense una decisió editorial explícita. Les dades en directe de la redacció no són necessàriament oficials.

Fonts principals: [Idescat](https://www.idescat.cat/pub/?geo=mun%3A082107&id=elem&n=391), [Ministeri](https://infoelectoral.interior.gob.es/es/elecciones-celebradas/area-de-descargas/), [Generalitat](https://eleccions.gencat.cat/), Ajuntament i arxiu propi. Les fitxes inclouen enllaços individuals a les fonts consultades.

Pendent: importació exhaustiva de fitxers originals, Senat i referèndums, avanços històrics de generals, hemeroteca sonora i automatització de l'arxivament de cada jornada.