# Christie Widget Designer

Sends commands to Christie Widget Designer, which is part of Pandoras Box.

## Setup

1. In Widget Designer, open **Connections > Remoting**.
2. Enable the TCP Server or the UDP Listener, and note its port.
   With the TCP Server, choose **Multi Client** if more than one device sends commands.
3. In Companion, enter the address of the Widget Designer computer, and the same port and protocol.

## Actions

- **WD Command** sends any Widget Designer command, such as `WDFaderUp(1,2)`. The module adds the curly brackets.
- **CustomScript Click** clicks a CustomScript.
- **Fade to Value** fades a fader to a value.

## Good to know

With UDP, the status is OK even when nothing is listening, because UDP has no connection.
