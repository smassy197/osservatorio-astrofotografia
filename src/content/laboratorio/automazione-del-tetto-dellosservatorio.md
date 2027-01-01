---
title: Automazione del tetto dell'osservatorio
categoria: Automazione
date: 2026-08-15T15:00:00.000+02:00
stato: Operativo
descrizione: Sistema di automazione del tetto scorrevole dell'osservatorio
  astronomico, progettato per consentire l'apertura e la chiusura da remoto e
  garantire la protezione della strumentazione in caso di condizioni
  meteorologiche avverse.
immagini:
  - /images/uploads/screenshot-850-.png
materiali: >-
  Motore elettrico Tecnosky da 50 Nm, per tetti scorrevoli di osservatori
  astronomici.


  Guida di scorrimento in gomma resistente.


  Modulo Shelly Plus 2PM per il comando del motore tramite Wi-Fi.


  Due finecorsa meccanici Heschen HS-8108, indipendenti dalla rete Wi-Fi.


  Due sensori magnetici Sonoff SNZB-04P, collegati alla rete Zigbee, per il rilevamento dello stato di apertura e chiusura.


  Supporti meccanici di arresto per impedire la fuoriuscita del tetto dalle guide laterali.


  Raspberry Pi e sistema Home Assistant per la supervisione e la gestione della sicurezza.


  Stazione meteorologica Bresser, integrata attraverso WeeWX.


  AllSkyCam per il monitoraggio delle condizioni del cielo.


  Driver sviluppato personalmente per l'integrazione con il componente Dome di NINA.
codice: "Qui trovi il driver di collegamento tra NINA e Shelly 2pm: \\[Dome
  Scarzella](https://github.com/smassy197/Dome-Scarzella/latest) "
---
Il progetto nasce dall'esigenza di rendere l'osservatorio il più possibile autonomo e sicuro, soprattutto durante le sessioni di astrofotografia notturna e quando non è presidiato.

Il tetto, con dimensioni di 250 × 250 cm e un peso inferiore ai 100 kg, scorre orizzontalmente lungo il lato nord-est dell'osservatorio. Il movimento è fluido e costante, grazie al motore da 50 Nm, adeguatamente dimensionato per la struttura.

Ho realizzato un sistema di controllo che integra diverse tecnologie, mantenendo distinti il comando del movimento e i dispositivi di sicurezza. Lo Shelly Plus 2PM gestisce l'alimentazione del motore attraverso la rete Wi-Fi, mentre i finecorsa meccanici intervengono fisicamente al raggiungimento delle posizioni di apertura e chiusura. I sensori Zigbee forniscono un'ulteriore conferma dello stato del tetto, permettendo di confrontare le informazioni provenienti dai diversi dispositivi.

Per integrare il sistema nell'automazione astronomica ho sviluppato personalmente un driver che consente a NINA di comandare il tetto attraverso il componente Dome. In questo modo le operazioni di apertura e chiusura possono essere inserite direttamente nelle sequenze automatiche di acquisizione.

Home Assistant svolge invece il ruolo di supervisore della sicurezza meteorologica. I dati della stazione Bresser, acquisiti tramite WeeWX, e le informazioni provenienti dalla AllSkyCam vengono utilizzati per monitorare le condizioni ambientali. Quando vengono rilevate situazioni potenzialmente pericolose, come pioggia o raffiche di vento oltre le soglie impostate, Home Assistant può intervenire indipendentemente da NINA, inviando il comando di chiusura del tetto e interrompendo un'eventuale sessione osservativa in corso.

L'obiettivo è ottenere un osservatorio automatizzato, nel quale il controllo attraverso NINA, la supervisione di Home Assistant e le protezioni meccaniche ed elettroniche lavorino insieme per tutelare la strumentazione.
