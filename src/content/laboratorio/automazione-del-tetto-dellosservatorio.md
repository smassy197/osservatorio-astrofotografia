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
materiali: Tetto scorrevole in orizzontare su una ghira di gomma resistente
  lungo il lato nord-est dell'ossservatorio. Come motore ho usato un motore per
  osservatorio tecnosky da 1,5m e 2m. il mio osservatorio in effetti ha un lato
  da 250 x 250, ma il tetto ha un peso inferiore ai 100 kg e la potenza del 50nm
  del motore rendono le operazioni agevoli. il movimento è fluido e costante. il
  motore è controllato da uno shelly 2pm controllato direttamente in wifi. come
  finecorsa fisici, indiopendenti dal wifi, ho inserito gli Heschen HS-8108 che
  mi assicurato una interruzione del tetto in apertura e chiusura, oltre ai
  supporti di blocco pee evitare l'usacita dalle due fuide laterali. in aggiunta
  ho inserito due moduli sonoff SNZB-04p collegati alla mia rete zigbee, come
  sensori apriporta, che mi danno il segnale di aperetura e chisura, in modo che
  possa triangolare questo segnale per una sicurezza ancora migliore. ho poi
  costruito un driver che integra lo shelly affinchè possa lavorare con il
  componente Dome di NINA, e quindi possa essere comandato direttamente dalla
  sequenza. in caso di problemi, esempio meteo, rilevati sia dalla stazione
  Breffer che dalla AllskyCam, il sistema domestico HA byoassa il tutto e invia
  segnale di chiusura all tetto dell'osservatorio, bloccando una eventuale
  sessione in corso.
---
Il progetto nasce dall'esigenza di rendere l'osservatorio il più possibile autonomo e sicuro, soprattutto durante le sessioni di astrofotografia notturna.

Il tetto scorrevole, movimentato da un motore elettrico, è gestito attraverso un modulo Shelly Plus 2PM, integrato con Home Assistant.

Il sistema permette di comandare l'apertura e la chiusura del tetto da remoto, monitorandone lo stato attraverso appositi sensori di fine corsa.

Una parte fondamentale del progetto riguarda la sicurezza meteorologica. I dati della stazione meteo Bresser, acquisiti attraverso WeeWX e integrati in Home Assistant, vengono utilizzati per controllare le condizioni esterne.

In presenza di pioggia o raffiche di vento superiori alle soglie impostate, il sistema può attivare la procedura di chiusura del tetto e inviare notifiche allo smartphone.

L'obiettivo è ridurre la necessità di interventi manuali e proteggere telescopio, camere astronomiche e tutta la strumentazione, anche quando l'osservatorio non è presidiato.

Il progetto è in continua evoluzione, con ulteriori miglioramenti dedicati all'affidabilità, alla sicurezza e all'automazione.
