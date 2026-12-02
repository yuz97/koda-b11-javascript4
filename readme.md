```mermaid
flowchart TD


START@{ shape: circle ,label: "start"}
KONDISI@{shape:  diamond, label: "i < angka "}
INPUT@{shape:  rect ,label: "angka = 5"}
INPUT4@{shape:  rect ,label: "i = 0"}
TEXT@{shape : rect,label : " text = ' ' "}
INPUT2@{shape : rect ,label : "j = 1"}
KONDISI2@{ shape : diamond, label : "j <= angka - i"}
TEXT2@{shape : rect, label : "text + ' ' "}
TEXT3@{shape : rect, label : "a = 0 "}
INCREMENT2@{shape : rect ,label : "j++"}
TEXT4@{shape : rect ,label : "text = text+'* '"}
INCREMENT3@{shape : rect ,label : "a++"}
KONDISI3@{shape : diamond ,label: "a < = i"}
CONSOLE@{ shape: rect, label : " console.log(text) "}
INCREMENT4@{ shape: rect , label : "i++"}
END@{ shape: dbl-circ ,label:" end "}



START-->INPUT
INPUT-->INPUT4
INPUT4-->KONDISI
KONDISI --TRUE-->TEXT
KONDISI --FALSE-->END
TEXT--->INPUT2
INPUT2-->KONDISI2
KONDISI2--TRUE-->TEXT2
TEXT2-->INCREMENT2
INCREMENT2-->KONDISI2
KONDISI2--FALSE-->TEXT3
TEXT3-->KONDISI3
KONDISI3 --TRUE-->TEXT4
TEXT4-->INCREMENT3
INCREMENT3-->KONDISI3
KONDISI3--FALSE-->CONSOLE
CONSOLE-->INCREMENT4
INCREMENT4-->KONDISI

```
