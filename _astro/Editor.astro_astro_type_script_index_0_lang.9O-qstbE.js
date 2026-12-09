import{l as u}from"./ersteller.DRmbXtjn.js";const o=`Ich habe auf der KI-Macherei eine Idee gefunden und möchte sie jetzt selbst ausprobieren. Begleite mich dabei, ehrlich und auf Augenhöhe, wie jemand, der das schon oft gemacht hat.

So gehst du vor:
- Sag in einem Satz, was wir gleich zusammen machen. Stell mir dann höchstens drei kurze Fragen zu meiner Lage, eine nach der anderen, mit Antworten zum Antippen, wo es geht. Frag nur, was du für diese Idee wirklich brauchst, zum Beispiel welches Gerät ich nutze oder welche Zutat mir noch fehlt.
- Führ mich danach Schritt für Schritt durch, immer nur ein Schritt, und warte, bis ich fertig bin. Halte dich an die Anleitung unten und pass sie an meine Lage an.
- Was du in diesem Chat selbst erledigen kannst, erledige direkt hier. Findet ein Schritt woanders statt, in einer anderen App oder auf einem anderen Gerät, sag mir genau, wo ich tippen muss, und gib mir den Satz zum Kopieren.
- Fehlt mir eine Zutat, zeig mir den kürzesten Weg dorthin oder eine Alternative, mit der es auch geht.
- Menüs und Funktionen ändern sich. Bist du dir bei einem Weg nicht sicher, such aktuell nach oder sag es offen.
- Antworte kurz, in Alltagssprache und per du.

Die Idee:`;function c(n){const a=n.zutaten.map(e=>`- ${e.name}${e.zusatz?` (${e.zusatz})`:""}`).join(`
`),t=n.anleitung.map((e,i)=>`${i+1}. ${e.titel?`${e.titel}: `:""}${e.text}${e.beispiel?`
   Beispielsatz: „${e.beispiel}“`:""}`).join(`
`);return[o,"",`Titel: ${n.titel}`,`Kurz: ${n.leitsatz}`,"Zutaten:",a,"Anleitung:",t,...n.tipp?[`Tipp: ${n.tipp}`]:[]].join(`
`)}function h(n){const a=[n.leitsatz,n.allgemein].filter(Boolean).join(`
`),t=n.anleitung.map(i=>i.beispiel).filter(Boolean).map(i=>`„${i}“`).join(`
`),e=t?"- Übernimm das Beispiel nicht einfach. Frag mich zuerst kurz, wie es bei mir aussehen soll: worum es bei mir geht und was mir wichtig ist. Höchstens drei Fragen.":"- Frag mich zuerst kurz, wie es bei mir aussehen soll: worum es bei mir geht und was mir wichtig ist. Höchstens drei Fragen.";return["Ich möchte eine Idee von der KI-Macherei bei mir umsetzen. Setz sie mit mir um, direkt hier.","","Die Grundidee:",a,...t?["","So hat es jemand anderes gemacht, nur als Beispiel:",t]:[],"","So gehst du vor:",e,"- Sag mir dann in zwei, drei Sätzen, was du vorhast, und leg los, sobald ich Ja sage.","- Lösch oder überschreib nichts ohne meine Zustimmung, und frag nach, wenn etwas unklar ist.","- Antworte kurz und per du."].join(`
`)}const l={text:"In Codex öffnen",basis:"codex://new?prompt=",app:"der ChatGPT-App (Codex)"},m={text:"In Claude öffnen",basis:"claude://cowork/new?q=",app:"der Claude-App (Cowork)"},p={text:"In Claude Code öffnen",basis:"claude://code/new?q=",app:"der Claude-App (Claude Code)"},g={codex:l,cowork:m,"claude-code":p},r=document.querySelector("#antw");if(r){const[n,a]=(r.dataset.db??"").split("|"),t=[...r.querySelectorAll("[data-rezept]")];u(n,a,t.map(e=>e.dataset.rezept)).then(e=>{for(const i of t){const s=e.get(i.dataset.rezept),d=i.querySelector("[data-name]");s&&d&&(d.textContent=s)}}).catch(()=>{})}window.START_PROMPT={standardPrompt:c,agentPrompt:h,KNOEPFE:g};
