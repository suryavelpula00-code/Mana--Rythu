# User journeys and workflows

## Ask a crop question
1. Farmer opens home screen in Telugu.
2. Farmer taps Speak (if browser supports speech recognition) or types.
3. Transcript appears in editable text box.
4. Farmer sends question.
5. Backend classifies broad topic and returns a cautious answer and follow-up questions.
6. Farmer can replay supported speech, save the guidance or continue with follow-ups.

## Share crop photo
1. Farmer selects or captures a crop image.
2. App displays a local preview.
3. App explicitly states that no automated diagnosis is connected.
4. Farmer is prompted to describe crop, age, symptoms and district and consult an expert for
   serious or spreading damage.

## Check reference information
Weather, mandi and scheme panels show example records with SIMULATED / VERIFY OFFICIALLY labels.
The app must never imply these are current live conditions.

## Offline use
The profile, saved guidance and recent history remain in browser localStorage on that device.
When offline, the UI indicates connection state and displays a fallback response if the API cannot
be reached. First-time use of the web app still requires loading it online unless installed/cached
as a PWA in a future enhancement.
