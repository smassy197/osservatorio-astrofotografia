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
---
Il progetto nasce dall'esigenza di rendere l'osservatorio il più possibile autonomo e sicuro, soprattutto durante le sessioni di astrofotografia notturna.

Il tetto scorrevole, movimentato da un motore elettrico, è gestito attraverso un modulo Shelly Plus 2PM, integrato con Home Assistant.

Il sistema permette di comandare l'apertura e la chiusura del tetto da remoto, monitorandone lo stato attraverso appositi sensori di fine corsa.

Una parte fondamentale del progetto riguarda la sicurezza meteorologica. I dati della stazione meteo Bresser, acquisiti attraverso WeeWX e integrati in Home Assistant, vengono utilizzati per controllare le condizioni esterne.

In presenza di pioggia o raffiche di vento superiori alle soglie impostate, il sistema può attivare la procedura di chiusura del tetto e inviare notifiche allo smartphone.

L'obiettivo è ridurre la necessità di interventi manuali e proteggere telescopio, camere astronomiche e tutta la strumentazione, anche quando l'osservatorio non è presidiato.

Il progetto è in continua evoluzione, con ulteriori miglioramenti dedicati all'affidabilità, alla sicurezza e all'automazione.
