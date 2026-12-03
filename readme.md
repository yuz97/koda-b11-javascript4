# Segitiga sama kaki

```mermaid
flowchart TD

START@{ shape: circle ,label: "start"}
KONDISI@{shape:  diamond, label: "i < angka "}
INPUT@{shape:  lean-r ,label: "angka = 5"}
INPUT4@{shape:  lean-r ,label: "i = 0"}
TEXT@{shape : rect,label : " text = ' ' "}
INPUT2@{shape : lean-r ,label : "j = 1"}
KONDISI2@{ shape : diamond, label : "j <= angka - i"}
TEXT2@{shape : rect, label : "text + ' ' "}
TEXT3@{shape : lean-r, label : "a = 0 "}
INCREMENT2@{shape : rect ,label : "j++"}
TEXT4@{shape : rect ,label : "text = text+'* '"}
INCREMENT3@{shape : rect ,label : "a++"}
KONDISI3@{shape : diamond ,label: "a < = i"}
CONSOLE@{ shape: lean-r, label : " console.log(text) "}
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

# Persegi

```mermaid
flowchart TD
    START@{ shape: circle, label: "start" }
    INPUT@{ shape: lean-r, label: "angka = 5" }
    INIT@{ shape: lean-r, label: "i = 0" }
    COND@{ shape: diam, label: "i < angka" }
    TEXT@{ shape: rect, label: "text = ''" }
    INIT2@{ shape: lean-r, label: "a = 0" }
    COND2@{ shape: diam, label: "a < angka" }
    IF_COND@{ shape: diam, label: "i == 0 || i == angka - 1 || a == 0 || a == angka - 1" }
    TEXT2@{ shape: rect, label: "text = text + '* '" }
    TEXT3@{ shape: rect, label: "text = text + '   '" }
    INCR2@{ shape: rect, label: "a++" }
    PRINT@{ shape: lean-r, label: "console.log(text)" }
    INCR@{ shape: rect, label: "i++" }
    END@{ shape: dbl-circ, label: "end" }

    START --> INPUT
    INPUT --> INIT
    INIT --> COND
    COND -- TRUE --> TEXT
    TEXT --> INIT2
    INIT2 --> COND2
    COND2 -- TRUE --> IF_COND
    IF_COND -- TRUE --> TEXT2
    IF_COND -- FALSE --> TEXT3
    TEXT2 --> INCR2
    TEXT3 --> INCR2
    INCR2 --> COND2
    COND2 -- FALSE --> PRINT
    PRINT --> INCR
    INCR --> COND
    COND -- FALSE --> END

```

# Checkbox

```mermaid
flowchart TD
 START@{ shape: circle, label: "start" }
 INPUT@{ shape: lean-r, label: "angka = 5" }
 INIT@{ shape: lean-r, label: "i = 0" }
 COND@{ shape: diam, label: "i < angka" }
 TEXT@{ shape: rect, label: "text = ''" }
 INIT2@{ shape: lean-r, label: "a = 0" }
 COND2@{ shape: diam, label: "a < angka" }
 IF1@{ shape: diam, label: "i == 0 || i == angka - 1 || a == 0 || a == angka - 1 || i + a == angka - 1" }
 IF2@{ shape: diam, label: "i == 0 || i == angka + 1 || a == 0 || a == angka + 1 || i + a == angka + 1 || i == a" }
 STAR1@{ shape: rect, label: "text = text + '* '" }
 STAR2@{ shape: rect, label: "text = text + '* '" }
 SPACE@{ shape: rect, label: "text = text + '  '" }
 INCR2@{ shape: rect, label: "a++" }
 PRINT@{ shape: lean-r, label: "console.log(text)" }
 INCR@{ shape: rect, label: "i++" }
 END@{ shape: dbl-circ, label: "end" }

 START --> INPUT
 INPUT --> INIT
 INIT --> COND
 COND -- TRUE --> TEXT
 TEXT --> INIT2
 INIT2 --> COND2
 COND2 -- TRUE --> IF1
 IF1 -- TRUE --> STAR1
 IF1 -- FALSE --> IF2
 IF2 -- TRUE --> STAR2
 IF2 -- FALSE --> SPACE
 STAR1 --> INCR2
 STAR2 --> INCR2
 SPACE --> INCR2
 INCR2 --> COND2
 COND2 -- FALSE --> PRINT
 PRINT --> INCR
 INCR --> COND
 COND -- FALSE --> END


```

# Segitiga Terbalik

```mermaid
flowchart TD

    START@{ shape : circle ,label : "start"}
    INITIAL@{ shape : lean-r, label : " i = angka" }
    INPUT@{ shape : lean-r, label : "angka = 5" }
    COND@{shape : diam,label : "i > 0"}
    TEXT@{shape:rect ,label : "text = ' ' "}
    DECR@{shape: rect ,label : "i--"}
    INPUT2@{ shape : lean-r, label : "j = 0" }
    COND2@{ shape : diam, label : "j  < angka" }
    INCR@{shape: rect ,label : "j++"}
    TEXT2@{shape:rect ,label : "text = text+'' "}
    INPUT3@{ shape : lean-r, label : "a = 0 " }
    COND3@{ shape: diam, label : "a < i"  }
    INCR2@{shape: rect ,label : "a++"}
    TEXT3@{shape: rect ,label : "text = text+'* ' "}
    TEXT4@{shape: lean-r ,label : "console.log(text)"}
    END@{ shape : dbl-circ ,label : "end"}

    START --> INPUT
    INPUT --> INITIAL
    INITIAL --> COND
    COND -- TRUE --> TEXT
    TEXT --> INPUT2
    INPUT2 --> COND2
    COND2 -- TRUE --> TEXT2
    TEXT2 --> INCR
    INCR --> COND2
    COND2 -- FALSE --> INPUT3
    INPUT3 --> COND3
    COND3 -- TRUE --> TEXT3
    TEXT3 --> INCR2
    INCR2 --> COND3
    COND3 -- FALSE --> TEXT4
    TEXT4 --> DECR
    DECR --> COND
    COND -- FALSE --> END

```
