
// describe('Add to Cart then Export (separate tests)', () => {
//   const baseUrl = 'https://superhome.co.il';
//   const resultsPath = 'cypress/test-results/cart-items.json';
//   const xlsxFixturePath = 'cypress/fixtures/xlsx.full.min.js';
//   const xlsxCdn = 'https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js';

//   it('adds products to cart (same flow you had) and saves cart JSON', () => {
//     const results = [];

//     // --- add first product (as in your working code)
//     cy.visit(baseUrl + '/collections/%D7%94%D7%92%D7%A9%D7%94');
//     cy.get('#ProductCard-4852824440877', { timeout: 20000 }).should('be.visible').click();
//     cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
//     cy.wait(1500);

//     // sometimes you added again - keep that extra add if that was in your working flow
//     cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
//     cy.wait(1500);

//     // --- add second product
//     cy.visit(baseUrl + '/collections/%D7%A6%D7%A2%D7%A6%D7%95%D7%A2%D7%99%D7%9D');
//     cy.get('#ProductCard-6601834201133', { timeout: 20000 }).should('be.visible').click();
//     cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
//     cy.wait(1500);

//     // --- add third product (with the link you specified)
//     cy.visit('https://superhome.co.il/collections/%D7%90%D7%A4%D7%99%D7%99%D7%94/%D7%9B%D7%9C%D7%99-%D7%90%D7%A4%D7%99%D7%99%D7%94?usf_sort=bestselling');
//     cy.get('#ProductCard-6538383818797', { timeout: 20000 }).should('be.visible').click();
//     cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
//     cy.wait(1500);

//     // navigate to cart and collect data
//     cy.visit(baseUrl + '/cart');
//     cy.get('tbody[data-cart-line-items] tr.cart__row', { timeout: 15000 })
//       .then(($rows) => {
//         // push count of rows as a simple check (you can expand this)
//         results.push({ בדיקה: 'כמות מוצרים', כמות: $rows.length });
//       })
//       .then(() => cy.get('#revy-cart-subtotal-price').invoke('text'))
//       .then((price) => {
//         results.push({ בדיקה: 'סכום ביניים', מחיר: price ? price.trim() : 'N/A' });
//       })
//       .then(() => {
//         // איסוף שורות העגלה מפורטות לשימוש בייצוא
//         const collected = [];
//         cy.get('tbody[data-cart-line-items] tr.cart__row').each(($row) => {
//           const $r = Cypress.$($row);
//           const name = $r.find('a[href*="/products/"]').text().trim() || $r.find('.cart__product-title').text().trim() || 'N/A';
//           const qty = $r.find('.cart__qty-input').val() || $r.find('input[type="number"]').val() || '1';
//           collected.push({ name, qty: String(qty) });
//         }).then(() => {
//           const payload = {
//             timestamp: new Date().toISOString(),
//             summary: results,
//             collected,
//             // read subtotal again to be safe
//           };
//           // שמירת JSON שנקרא על ידי המבחן השני
//           cy.writeFile(resultsPath, payload, 'utf8');
//           cy.log('Cart JSON saved to', resultsPath);
//         });
//       });
//   });

//   it('reads saved cart JSON and exports to XLSX (single page: /cart)', () => {
//     // קרא את ה-JSON שנוצר במבחן הראשון
//     cy.readFile(resultsPath, { timeout: 15000 }).then((payload) => {
//       // עבור לעמוד העגלה (המבחן עובד בדף הזה בלבד)
//       cy.visit(baseUrl + '/cart', { failOnStatusCode: false });

//       // נסיון ראשון: קרא fixture מקומי אם קיים, אחרת נטען מה-CDN
//       cy.readFile(xlsxFixturePath, 'utf8').then((xlsxSrc) => {
//         cy.window().then((win) => {
//           if (!win.XLSX) {
//             const script = win.document.createElement('script');
//             script.type = 'text/javascript';
//             script.text = xlsxSrc;
//             win.document.head.appendChild(script);
//           }
//         });
//       }).catch(() => {
//         // לא נמצא fixture מקומי -> הוספת script עם src לטעינה מה-CDN
//         cy.window().then((win) => {
//           if (!win.XLSX) {
//             const script = win.document.createElement('script');
//             script.type = 'text/javascript';
//             script.src = xlsxCdn;
//             script.async = false;
//             win.document.head.appendChild(script);
//           }
//         });
//       });

//       // חכה שה-XLSX יהיה מוכן בדפדפן
//       cy.window().its('XLSX', { timeout: 20000 }).should('exist').then(() => {
//         // עצב את הנתונים לגיליון
//         const rows = payload.collected.map((it, idx) => ({
//           index: idx + 1,
//           name: it.name,
//           qty: it.qty
//         }));
//         rows.push({ index: '', name: 'Subtotal', qty: payload.subtotal || 'N/A' });

//         // כתיבת ה-XLSX בדפדפן והעברת base64 לכתיבה בקובץ בצד Node
//         cy.window().then((win) => {
//           const XLSX = win.XLSX;
//           const wb = XLSX.utils.book_new();
//           const ws = XLSX.utils.json_to_sheet(rows);
//           XLSX.utils.book_append_sheet(wb, ws, 'Cart Results');
//           const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
//           const filePath = 'cypress/test-results/CartTestResults_separate.xlsx';
//           cy.writeFile(filePath, wbout, 'base64');
//           cy.log('XLSX written to', filePath);
//         });
//       });
//     });
//   });
// });

// cypress/e2e/cart-no-task.cy.js
// טסט יחיד: מוסיף פריטים בדיוק כפי ששלחת, ואז אוסף את העגלה ושומר CSV בסוף

describe('Add to Cart and export CSV in one test', () => {
  const baseUrl = 'https://superhome.co.il';
  const outputCsv = 'cypress/test-results/CartTestResults.csv';

  it('adds products (unchanged) and exports cart to CSV at the end', () => {
    // --- add first product (kept exactly as you provided)
    cy.visit(baseUrl + '/collections/%D7%94%D7%92%D7%A9%D7%94');
    cy.get('#ProductCard-4852824440877', { timeout: 20000 }).should('be.visible').click();
    cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
    cy.wait(1500);

    // Keeping the extra add you had
    cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
    cy.wait(1500);

    // --- add second product
    cy.visit(baseUrl + '/collections/%D7%A6%D7%A2%D7%A6%D7%95%D7%A2%D7%99%D7%9D');
    cy.get('#ProductCard-6601834201133', { timeout: 20000 }).should('be.visible').click();
    cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
    cy.wait(1500);

    // --- add third product
    cy.visit('https://superhome.co.il/collections/%D7%90%D7%A4%D7%99%D7%99%D7%94/%D7%9B%D7%9C%D7%99-%D7%90%D7%A4%D7%99%D7%99%D7%94?usf_sort=bestselling');
    cy.get('#ProductCard-6538383818797', { timeout: 20000 }).should('be.visible').click();
    cy.get('button[data-add-to-cart]', { timeout: 15000 }).click();
    cy.wait(1500);

    // --- עכשיו ננווט לעמוד העגלה ונאסוף את הנתונים לשמירה כ־CSV
    cy.visit(baseUrl + '/cart', { failOnStatusCode: false });

    // Helper: convert array of objects to CSV
    function toCsv(rows) {
      if (!rows || rows.length === 0) return '';
      const headers = Object.keys(rows[0]);
      const escapeCell = (val) => {
        if (val === null || val === undefined) return '';
        const s = String(val);
        return `"${s.replace(/"/g, '""')}"`;
      };
      const lines = [];
      lines.push(headers.join(','));
      rows.forEach(r => {
        const row = headers.map(h => escapeCell(r[h]));
        lines.push(row.join(','));
      });
      return lines.join('\r\n');
    }

    // איסוף השורות, ממיר ושומר
    cy.get('tbody[data-cart-line-items] tr.cart__row', { timeout: 15000 })
      .then(($rows) => {
        const collected = [];
        $rows.each((i, row) => {
          const $r = Cypress.$(row);
          const name = $r.find('a[href*="/products/"]').text().trim() || $r.find('.cart__product-title').text().trim() || 'N/A';
          const qty = $r.find('.cart__qty-input').val() || $r.find('input[type="number"]').val() || '1';
          const price = $r.find('.cart__price, .product-item-price, .price').text().trim() || 'N/A';
          collected.push({ 'מספר': i + 1, 'שם המוצר': name, 'כמות': String(qty), 'מחיר': price });
        });
        return collected;
      })
      .then((collected) => {
        // קבלת סכום ביניים (אם קיים) והוספת שורת סיכום
        return cy.get('#revy-cart-subtotal-price, .cart__subtotal, #CartSubtotal', { timeout: 15000 }).invoke('text')
          .then((subtotalText) => {
            const subtotal = subtotalText ? subtotalText.trim() : 'N/A';
            collected.push({ 'מספר': '', 'שם המוצר': 'סכום ביניים', 'כמות': subtotal, 'מחיר': '' });
            const csv = toCsv(collected);
            // שמירת הקובץ בתיקיית test-results
            cy.writeFile(outputCsv, csv, 'utf8').then(() => {
              cy.log('CSV generated at', outputCsv);
              // צילום מסך מסכם
              cy.screenshot('cart-summary');
            });
          });
      });
  });
});