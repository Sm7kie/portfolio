const notes=[
  {
    id:'wireless',tag:'wireless',title:'What a Wi-Fi network name leaves out',
    summary:'A lesson in network identity from my ESP8266 simulator.',
    body:[
      ['A familiar label','A phone’s Wi-Fi picker offers a deceptively simple view of the world. You see a network name, a signal indicator and a lock. Which of those identifies the organization operating the network?'],
      ['Two different questions','My ESP8266 simulator brought two ideas together. Deauthentication affects whether a device stays connected. An evil twin raises a different question about which network the device trusts when it connects. Treating them as one event makes it harder to understand either one.'],
      ['What the interface should show','I built a web interface to select a test network and review activity. The important distinction for a reader is between the name a network advertises and the evidence that connects an event to a particular access point. A name alone cannot carry that whole story.']
    ],related:'wifi-lab'
  },
  {
    id:'hashes',tag:'tooling',title:'Hash Auditor and the limits of auto-detection',
    summary:'Why a tool can recognize a format and still be uncertain about the algorithm.',
    body:[
      ['A short string, a long list of possibilities','One feature of my command-line tool is automatic hash detection. The interesting part is deciding what the tool can say with confidence. A string of 64 hexadecimal characters represents 32 bytes. It does not tell us how those bytes were produced.'],
      ['Format and context','Some stored values include a recognizable prefix. Others contain a bare digest, with the salt and parameters stored separately. These two inputs deserve different answers, even when their digest lengths match.'],
      ['A better result','I think of detection as a shortlist. The program can explain what matches, which algorithms the local OpenSSL installation supports and what context is missing. An explicit unknown is a useful result when the alternative would be a guess.']
    ],related:'hash-auditor'
  },
  {
    id:'reporting',tag:'disclosure',title:'A disclosure report someone else can use',
    summary:'How I separate an observation from its impact and keep evidence small.',
    body:[
      ['Start with the observation','A useful report lets a reader tell what happened before they decide how serious it is. I start with the expected behavior, then describe what changed and which account or resource was involved.'],
      ['Leave room for uncertainty','The strongest statement in the report should follow from the evidence. If I only observed a result with my own test data, I can say exactly that. Wider impact belongs in a separate paragraph with the assumptions spelled out.'],
      ['Make the report easy to revisit','An event time, a short sequence of actions and a redacted screenshot can do more work than a long transcript. When the team responds, both sides have a clear description of what a successful fix should change.']
    ],related:'recognition'
  },
  {
    id:'interfaces',tag:'lab notes',title:'When a small security tool needs a screen',
    summary:'Choosing between a web interface and a command line for two different projects.',
    body:[
      ['The next action matters','The Wi-Fi simulator and Hash Auditor both handle technical information, yet the most useful way to interact with each is different. The deciding factor for me is what the person using the tool needs to do next.'],
      ['Watch a changing system','For the ESP8266 project, the user selects a test network and watches activity. Keeping those two views together in a browser makes it easy to see which environment an event belongs to.'],
      ['Repeat a precise operation','Hash Auditor works on discrete inputs. A command line makes the chosen options visible and gives each run a clear beginning and end. A smaller interface can be more expressive when it matches the shape of the task.']
    ],related:'projects'
  }
];
if (typeof module!=='undefined') module.exports=notes;
