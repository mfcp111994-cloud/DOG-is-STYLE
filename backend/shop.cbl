IDENTIFICATION DIVISION.
       PROGRAM-ID. DOG-IS-STYLE-SHOP.

       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT STOCK-FILE ASSIGN TO "backend/stock.dat"
               ORGANIZATION IS LINE SEQUENTIAL
               FILE STATUS IS WS-STOCK-STATUS.

       DATA DIVISION.
       FILE SECTION.
       FD  STOCK-FILE.
       01  STOCK-RECORD.
           05 SF-ID               PIC X(5).
           05 SF-STOCK            PIC 9(4).

       WORKING-STORAGE SECTION.
       01  WS-STOCK-STATUS        PIC XX VALUE SPACES.
       01  WS-CMD                 PIC X(32) VALUE SPACES.
       01  WS-STDIN-LINE          PIC X(1024) VALUE SPACES.
       01  WS-IDX                 PIC 9(2) VALUE 0.
       01  WS-SEARCH-POS          PIC 9(4) VALUE 0.
       01  WS-QTY-POS             PIC 9(4) VALUE 0.
       01  WS-QTY-STR             PIC X(6) VALUE SPACES.
       01  WS-QTY-NUM             PIC 9(4) VALUE 0.
       01  WS-LINE-TOTAL          PIC 9(9) VALUE 0.
       01  WS-GRAND-TOTAL         PIC 9(9) VALUE 0.
       01  WS-PRICE-DISP          PIC Z(6)9.
       01  WS-STOCK-DISP          PIC Z(3)9.
       01  WS-START-DISP          PIC Z(3)9.
       01  WS-TOTAL-DISP          PIC Z(8)9.

       01  WS-CATALOG.
           05 WS-ITEM OCCURS 15 TIMES.
              10 WI-ID            PIC X(5).
              10 WI-NAME          PIC X(20).
              10 WI-CATEGORY      PIC X(15).
              10 WI-PRICE-CENT    PIC 9(7).
              10 WI-START-STOCK   PIC 9(4).
              10 WI-CUR-STOCK     PIC 9(4).
              10 WI-DESC          PIC X(60).

       PROCEDURE DIVISION.
       MAIN-LOGIC.
           PERFORM INIT-CATALOG
           ACCEPT WS-CMD FROM COMMAND-LINE
           MOVE FUNCTION TRIM(WS-CMD) TO WS-CMD

           IF WS-CMD = "--reset"
               PERFORM SAVE-STOCK-FILE
               DISPLAY '{"ok":true,"message":"Stock reset"}'
               STOP RUN
           END-IF

           PERFORM LOAD-STOCK-FILE

           IF WS-CMD = "--order"
               PERFORM PROCESS-ORDER
               STOP RUN
           END-IF

           PERFORM DISPLAY-PRODUCTS-JSON
           STOP RUN.

       INIT-CATALOG.
           MOVE "DS-01" TO WI-ID(1)
           MOVE "Pet Shampoo" TO WI-NAME(1)
           MOVE "Grooming" TO WI-CATEGORY(1)
           MOVE 22000 TO WI-PRICE-CENT(1)
           MOVE 25 TO WI-START-STOCK(1)
           MOVE 25 TO WI-CUR-STOCK(1)
           MOVE "Gentle daily wash for clean, soft fur." TO WI-DESC(1)

           MOVE "DS-02" TO WI-ID(2)
           MOVE "Fur Conditioner" TO WI-NAME(2)
           MOVE "Grooming" TO WI-CATEGORY(2)
           MOVE 24000 TO WI-PRICE-CENT(2)
           MOVE 20 TO WI-START-STOCK(2)
           MOVE 20 TO WI-CUR-STOCK(2)
           MOVE "Smoothing rinse that helps detangle coats." TO WI-DESC(2)

           MOVE "DS-03" TO WI-ID(3)
           MOVE "Pet Powder" TO WI-NAME(3)
           MOVE "Grooming" TO WI-CATEGORY(3)
           MOVE 15000 TO WI-PRICE-CENT(3)
           MOVE 30 TO WI-START-STOCK(3)
           MOVE 30 TO WI-CUR-STOCK(3)
           MOVE "Light dusting powder for fresh between-bath care." TO WI-DESC(3)

           MOVE "DS-04" TO WI-ID(4)
           MOVE "Dog Cologne" TO WI-NAME(4)
           MOVE "Grooming" TO WI-CATEGORY(4)
           MOVE 18000 TO WI-PRICE-CENT(4)
           MOVE 25 TO WI-START-STOCK(4)
           MOVE 25 TO WI-CUR-STOCK(4)
           MOVE "Mild, pet-friendly scent for daily outings." TO WI-DESC(4)

           MOVE "DS-05" TO WI-ID(5)
           MOVE "Paw Balm" TO WI-NAME(5)
           MOVE "Care" TO WI-CATEGORY(5)
           MOVE 19500 TO WI-PRICE-CENT(5)
           MOVE 22 TO WI-START-STOCK(5)
           MOVE 22 TO WI-CUR-STOCK(5)
           MOVE "Moisturizing balm for dry or rough paw pads." TO WI-DESC(5)

           MOVE "DS-06" TO WI-ID(6)
           MOVE "Dog Sneakers" TO WI-NAME(6)
           MOVE "Footwear" TO WI-CATEGORY(6)
           MOVE 55000 TO WI-PRICE-CENT(6)
           MOVE 15 TO WI-START-STOCK(6)
           MOVE 15 TO WI-CUR-STOCK(6)
           MOVE "Breathable walk sneakers with gripped soles." TO WI-DESC(6)

           MOVE "DS-07" TO WI-ID(7)
           MOVE "Pet Boots" TO WI-NAME(7)
           MOVE "Footwear" TO WI-CATEGORY(7)
           MOVE 62000 TO WI-PRICE-CENT(7)
           MOVE 15 TO WI-START-STOCK(7)
           MOVE 15 TO WI-CUR-STOCK(7)
           MOVE "Sturdy ankle boots for wet or rough pavement." TO WI-DESC(7)

           MOVE "DS-08" TO WI-ID(8)
           MOVE "Denim Jacket" TO WI-NAME(8)
           MOVE "Apparel" TO WI-CATEGORY(8)
           MOVE 78000 TO WI-PRICE-CENT(8)
           MOVE 12 TO WI-START-STOCK(8)
           MOVE 12 TO WI-CUR-STOCK(8)
           MOVE "Classic pet denim jacket with easy snap closure." TO WI-DESC(8)

           MOVE "DS-09" TO WI-ID(9)
           MOVE "Dog Hoodie" TO WI-NAME(9)
           MOVE "Apparel" TO WI-CATEGORY(9)
           MOVE 65000 TO WI-PRICE-CENT(9)
           MOVE 18 TO WI-START-STOCK(9)
           MOVE 18 TO WI-CUR-STOCK(9)
           MOVE "Cozy fleece hoodie for cool mornings and errands." TO WI-DESC(9)

           MOVE "DS-10" TO WI-ID(10)
           MOVE "Pet Polo Shirt" TO WI-NAME(10)
           MOVE "Apparel" TO WI-CATEGORY(10)
           MOVE 48000 TO WI-PRICE-CENT(10)
           MOVE 20 TO WI-START-STOCK(10)
           MOVE 20 TO WI-CUR-STOCK(10)
           MOVE "Smart casual knit polo for stylish strolls." TO WI-DESC(10)

           MOVE "DS-11" TO WI-ID(11)
           MOVE "Dog Collar" TO WI-NAME(11)
           MOVE "Walk Gear" TO WI-CATEGORY(11)
           MOVE 26000 TO WI-PRICE-CENT(11)
           MOVE 30 TO WI-START-STOCK(11)
           MOVE 30 TO WI-CUR-STOCK(11)
           MOVE "Everyday adjustable collar with secure buckle." TO WI-DESC(11)

           MOVE "DS-12" TO WI-ID(12)
           MOVE "Pet Harness" TO WI-NAME(12)
           MOVE "Walk Gear" TO WI-CATEGORY(12)
           MOVE 45000 TO WI-PRICE-CENT(12)
           MOVE 20 TO WI-START-STOCK(12)
           MOVE 20 TO WI-CUR-STOCK(12)
           MOVE "Chest-friendly harness for balanced walking control." TO WI-DESC(12)

           MOVE "DS-13" TO WI-ID(13)
           MOVE "Dog Leash" TO WI-NAME(13)
           MOVE "Walk Gear" TO WI-CATEGORY(13)
           MOVE 32000 TO WI-PRICE-CENT(13)
           MOVE 25 TO WI-START-STOCK(13)
           MOVE 25 TO WI-CUR-STOCK(13)
           MOVE "Durable lead with comfortable handle and clip." TO WI-DESC(13)

           MOVE "DS-14" TO WI-ID(14)
           MOVE "Pet Bandana" TO WI-NAME(14)
           MOVE "Accessories" TO WI-CATEGORY(14)
           MOVE 14000 TO WI-PRICE-CENT(14)
           MOVE 35 TO WI-START-STOCK(14)
           MOVE 35 TO WI-CUR-STOCK(14)
           MOVE "Lightweight neck bandana for casual style." TO WI-DESC(14)

           MOVE "DS-15" TO WI-ID(15)
           MOVE "Dog Sunglasses" TO WI-NAME(15)
           MOVE "Accessories" TO WI-CATEGORY(15)
           MOVE 35000 TO WI-PRICE-CENT(15)
           MOVE 16 TO WI-START-STOCK(15)
           MOVE 16 TO WI-CUR-STOCK(15)
           MOVE "Fun tinted eyewear for sunny photo walks." TO WI-DESC(15).

       LOAD-STOCK-FILE.
           OPEN INPUT STOCK-FILE
           IF WS-STOCK-STATUS NOT = "00"
               PERFORM SAVE-STOCK-FILE
               EXIT PARAGRAPH
           END-IF
           PERFORM VARYING WS-IDX FROM 1 BY 1 UNTIL WS-IDX > 15
               READ STOCK-FILE
                   AT END EXIT PERFORM
                   NOT AT END
                       IF SF-ID = WI-ID(WS-IDX)
                           MOVE SF-STOCK TO WI-CUR-STOCK(WS-IDX)
                       END-IF
               END-READ
           END-PERFORM
           CLOSE STOCK-FILE.

       SAVE-STOCK-FILE.
           OPEN OUTPUT STOCK-FILE
           PERFORM VARYING WS-IDX FROM 1 BY 1 UNTIL WS-IDX > 15
               MOVE WI-ID(WS-IDX) TO SF-ID
               MOVE WI-CUR-STOCK(WS-IDX) TO SF-STOCK
               WRITE STOCK-RECORD
           END-PERFORM
           CLOSE STOCK-FILE.

       PROCESS-ORDER.
           ACCEPT WS-STDIN-LINE FROM SYSIN
           MOVE 0 TO WS-GRAND-TOTAL
           PERFORM VARYING WS-IDX FROM 1 BY 1 UNTIL WS-IDX > 15
               MOVE 0 TO WS-SEARCH-POS
               INSPECT WS-STDIN-LINE TALLYING WS-SEARCH-POS
                   FOR ALL WI-ID(WS-IDX)
               IF WS-SEARCH-POS > 0
                   PERFORM EXTRACT-QTY-FOR-ITEM
                   IF WS-QTY-NUM > 0 AND WS-QTY-NUM <= WI-CUR-STOCK(WS-IDX)
                       SUBTRACT WS-QTY-NUM FROM WI-CUR-STOCK(WS-IDX)
                       COMPUTE WS-LINE-TOTAL =
                           WI-PRICE-CENT(WS-IDX) * WS-QTY-NUM
                       ADD WS-LINE-TOTAL TO WS-GRAND-TOTAL
                   END-IF
               END-IF
           END-PERFORM
           PERFORM SAVE-STOCK-FILE
           MOVE WS-GRAND-TOTAL TO WS-TOTAL-DISP
           DISPLAY '{"ok":true,"totalCentavos":'
               FUNCTION TRIM(WS-TOTAL-DISP) '}'.

       EXTRACT-QTY-FOR-ITEM.
           MOVE 0 TO WS-QTY-NUM
           PERFORM VARYING WS-SEARCH-POS FROM 1 BY 1
               UNTIL WS-SEARCH-POS > 900
               IF WS-STDIN-LINE(WS-SEARCH-POS:5) = WI-ID(WS-IDX)
                   COMPUTE WS-QTY-POS = WS-SEARCH-POS + 13
                   MOVE SPACES TO WS-QTY-STR
                   PERFORM VARYING WS-QTY-POS FROM WS-QTY-POS BY 1
                       UNTIL WS-QTY-POS > 950
                       IF WS-STDIN-LINE(WS-QTY-POS:1) IS NUMERIC
                           STRING FUNCTION TRIM(WS-QTY-STR)
                               WS-STDIN-LINE(WS-QTY-POS:1)
                               DELIMITED BY SIZE INTO WS-QTY-STR
                       ELSE
                           IF FUNCTION TRIM(WS-QTY-STR) NOT = SPACES
                               EXIT PERFORM
                           END-IF
                       END-IF
                   END-PERFORM
                   MOVE FUNCTION NUMVAL(WS-QTY-STR) TO WS-QTY-NUM
                   EXIT PERFORM
               END-IF
           END-PERFORM.

       DISPLAY-PRODUCTS-JSON.
           DISPLAY '{"products":[' WITH NO ADVANCING
           PERFORM VARYING WS-IDX FROM 1 BY 1 UNTIL WS-IDX > 15
               MOVE WI-PRICE-CENT(WS-IDX) TO WS-PRICE-DISP
               MOVE WI-CUR-STOCK(WS-IDX) TO WS-STOCK-DISP
               MOVE WI-START-STOCK(WS-IDX) TO WS-START-DISP
               DISPLAY '{"id":"' WI-ID(WS-IDX) '",'
                   '"name":"' FUNCTION TRIM(WI-NAME(WS-IDX)) '",'
                   '"category":"' FUNCTION TRIM(WI-CATEGORY(WS-IDX)) '",'
                   '"priceCentavos":' FUNCTION TRIM(WS-PRICE-DISP) ','
                   '"startingStock":' FUNCTION TRIM(WS-START-DISP) ','
                   '"stock":' FUNCTION TRIM(WS-STOCK-DISP) ','
                   '"description":"' FUNCTION TRIM(WI-DESC(WS-IDX)) '"}'
                   WITH NO ADVANCING
               IF WS-IDX < 15
                   DISPLAY ',' WITH NO ADVANCING
               END-IF
           END-PERFORM
           DISPLAY ']}'.