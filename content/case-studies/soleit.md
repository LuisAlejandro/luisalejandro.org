# Soleit: Connecting a Tekscan pressure platform to Electron

I built the hardware integration in Venezuela. The only way I could test a live capture was to connect to a computer in Chile and ask someone to stand on the platform.

**Year:** 2020

**Team:** Luis Alejandro Martínez (contract technical lead), Saraí Santiago, Israel Lugo, Sergi Prats

**Deliverables:** Desktop app, REST API, Tekscan integration

[Client site](https://soleit.app/en/how-it-works/)

![Soleit assessment showing marked areas on diagrams of the lower legs and soles of both feet](/images/case-studies/soleit-hero.png)

## My role

In 2020, Soleit hired me as a contract technical lead for SoleTech 2.0. I designed the application, divided the work among three other developers and supervised their implementation. I wrote the integration with the Tekscan plantar pressure platform myself.

The team in Chile wanted clinicians to be able to open a patient record, capture pressure measurements and review the results in one application. Until then, parts of that workflow were manual and the analysis tools ran separately.

## The hardware

We knew how to build a web interface. What we could not do from an ordinary browser was load the proprietary .NET library that controlled the USB platform. Electron let us keep our web stack and launch a separate Python process on the computer connected to the hardware.

The manufacturer’s documentation did not tell me enough about the sequence of calls. How do you start a standing measurement? When can you stop a walking capture? How do you retrieve the recording once it stops? I had to work out that sequence by observing the SDK during live sessions.

I treated the pressure values reported by the platform as inputs. My job was to control the capture and retrieve the data. I did not independently validate the clinical accuracy of those measurements.

## Architecture

I used Python.NET to load the manufacturer’s DLL. The Python service initialized the sensor, set its sensitivity and read the dimensions of the pressure grid. The Ionic React interface could then request a capture without having to understand the SDK.

**Capture path on the clinic computer**

1. Electron · Ionic React interface
2. Socket.IO frames and recordings · HTTP controls
3. Python service · Flask and Python.NET
4. Manufacturer’s .NET SDK · USB
5. Tekscan plantar pressure platform

The distinction between a frame and a recording mattered. During a walking test, the interface needed a stream of frames to show pressure changing underfoot. At the end it needed the complete recording. I used separate Socket.IO events for those two jobs. Flask also handled HTTP requests such as stopping a capture.

The application backend had a different job. A Node.js and Express REST API managed application records in PostgreSQL. It also queried DynamoDB for insole data and used Amazon S3 for files.

[SoleTech 2.0 desktop application walkthrough](/images/case-studies/soleit-product.mov)

## Remote testing

During a remote desktop session, I could operate the software, but someone in Chile had to step onto the platform or walk across it. If I wanted to change how the interface displayed a recording, asking that person to repeat the walk made it hard to compare one version with the next.

I recorded the sensor data and replayed it locally. That gave me the same input for each change to the visualization. I still needed the real platform to test initialization, switching modes and stopping a live recording.

That separation is what I would keep on another hardware project: use a recorded session to investigate how the software handles data, and reserve time with the device for questions only the device can answer.

## Results

Soleit reached 150+ clinic subscriptions, and the platform supported 1,000+ patient diagnoses. The application also helped Soleit secure its Series B funding round.

![Patient registration form over the Soleit patient directory](/images/case-studies/soleit-gallery-1.png)

![Patient details form with identity and contact fields](/images/case-studies/soleit-gallery-2.png)

![User account editor with the role selector expanded](/images/case-studies/soleit-gallery-3.png)

![Soleit sign-in screen](/images/case-studies/soleit-gallery-4.png)

![New request showing separate options for the left and right foot](/images/case-studies/soleit-gallery-5.png)

![Front and back views of the lower legs with marked areas on each sole](/images/case-studies/soleit-gallery-6.png)

![Assessment form comparing the left and right foot side by side](/images/case-studies/soleit-gallery-7.png)

![New request with a completed upload step](/images/case-studies/soleit-gallery-8.png)

![Request list with color-coded status labels](/images/case-studies/soleit-gallery-9.png)

[Connecting an app to hardware? Let’s talk.](/contact) · [More work](/portfolio)
