import con from './createConnection.js';

async function createTables() {
  try {
    console.log("Connected!");
    // ...existing code...
const sqlCreateInventory = "CREATE TABLE IF NOT EXISTS inventory (id int AUTO_INCREMENT, category VARCHAR(255), src TEXT, backSrc TEXT, PRIMARY KEY(id));";


    const sqlInsertInventory = `INSERT INTO inventory (category, src, backSrc) VALUES
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750065718/%D7%9C%D7%91%D7%9F_%D7%A4%D7%A8%D7%97%D7%99%D7%9D_%D7%A2%D7%9E%D7%95%D7%93_2_nj6rpf.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750065718/%D7%9C%D7%91%D7%9F_%D7%A4%D7%A8%D7%97%D7%99%D7%9D_%D7%A2%D7%9E%D7%95%D7%93_1_fjnm33.jpg'), 
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750065717/%D7%A9%D7%99%D7%A9_-_%D7%96%D7%94%D7%91_%D7%A2%D7%9E%D7%95%D7%93_2_kaxehf.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750065718/%D7%A9%D7%99%D7%A9_-_%D7%96%D7%94%D7%91_%D7%A2%D7%9E%D7%95%D7%93_1_ttfryh.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079737/11%D7%90_dit0ej.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079742/11%D7%91_wrgi5w.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079734/10%D7%90_zgooin.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079735/10%D7%91_y83k1a.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079733/07%D7%90_atpeow.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079733/07%D7%91_qyufv3.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079731/06%D7%90_oxolgb.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079732/06%D7%91_adrrxv.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079722/05%D7%90_a7fbkf.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079730/05%D7%91_wwq1jt.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079720/04%D7%90_zrqxmn.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079721/04%D7%91_jb0mu1.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079721/03%D7%90_mdt2ny.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079721/03%D7%91_wruhfm.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079719/02%D7%90_cpskrr.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079719/02%D7%91_lzrp7r.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079718/01%D7%90_qcszbd.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079719/01%D7%91_y1qlrp.jpg'),
  ('invitationsWedding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079734/09%D7%90_vgnyia.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750079627/09%D7%91_n30xbv.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750099610/04%D7%90_shybjl.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096591/01%D7%91_a2pdai.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096593/03%D7%90_cewgxm.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096596/03%D7%91_xthhgn.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096598/05%D7%90_back0n.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096600/05%D7%91_zmt3jh.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096601/06%D7%90_zr9j6w.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096602/06%D7%91_cxycgk.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096610/09%D7%90_tg01uk.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096613/09%D7%91_hdvhw5.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096613/10%D7%90_xh7upu.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096614/10%D7%91_dmpdo8.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096616/11%D7%90_xztnn6.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096617/11%D7%91_t4qqw9.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096618/12%D7%90_dpgehk.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750098565/12%D7%91_ctbiuv.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096592/02%D7%90_ktcw2p.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750098568/02%D7%91_u0rrhi.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750099610/04%D7%90_shybjl.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750099408/04%D7%91_ccajud.jpg'),
  ('invitationsBarMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096607/08%D7%90_bqym5o.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750096608/08%D7%91_gy5rta.jpg'),
  ('invitationsBatMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100456/02%D7%90_uqasy8.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100456/02%D7%91_cpwigj.jpg'),
  ('invitationsBatMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100457/03%D7%90_ksrte3.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100457/03%D7%91_pe3vtk.jpg'),
  ('invitationsBatMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100457/04%D7%90_yxrrlh.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100458/04%D7%91_blerau.jpg'),
  ('invitationsBatMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100458/05%D7%90_bfjhqq.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100458/05%D7%91_praqrd.jpg'),
  ('invitationsBatMizva', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100456/01%D7%90_oucbqx.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100456/01%D7%91_ldeh5h.jpg'),
  ('EngagementAnnouncements', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750873720/%D7%9E%D7%96%D7%9C_%D7%98%D7%95%D7%91_%D7%9E%D7%99%D7%9B%D7%9C_%D7%91%D7%9F_%D7%99%D7%97%D7%99%D7%90%D7%9C1_iga56l.jpg', ''),
    ('EngagementAnnouncements', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750873721/%D7%9E%D7%96%D7%9C_%D7%98%D7%95%D7%91_%D7%9E%D7%99%D7%9B%D7%9C_%D7%91%D7%9F_%D7%99%D7%97%D7%99%D7%90%D7%9C_yrv4wu.jpg', ''),
  ('EngagementAnnouncements', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750873720/%D7%9E%D7%90%D7%95%D7%A8%D7%A1%D7%99%D7%9D_%D7%A6%D7%95%D7%A4%D7%99%D7%95%D7%A3_%D7%99%D7%93%D7%99%D7%93%D7%99%D7%941_obylny.jpg', ''),
    ('EngagementAnnouncements', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750873722/%D7%9E%D7%90%D7%95%D7%A8%D7%A1%D7%99%D7%9D_%D7%A6%D7%95%D7%A4%D7%99%D7%95%D7%A3_%D7%99%D7%93%D7%99%D7%93%D7%99%D7%94_n2roi9.jpg', ''),
    ('EngagementAnnouncements', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750873734/%D7%9E%D7%90%D7%95%D7%A8%D7%A1%D7%99%D7%9D_%D7%92%D7%95%D7%9C%D7%99%D7%90%D7%9F_%D7%90%D7%9C%D7%99%D7%A1%D7%99%D7%90%D7%9F-01_gqjiyk.jpg', ''),
     ('transparents', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750874223/Sugar_Kisses_vvasvo.jpg', ''),
       ('transparents', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750874224/%D7%A0%D7%A9%D7%99%D7%A7%D7%95%D7%AA-%D7%9C%D7%A8%D7%90%D7%A9-%D7%94%D7%A9%D7%A0%D7%943_i2qntf.jpg', ''),
  ('transparents', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750874224/chocolate-transfer-21_qbdyht.jpg', ''),
     ('transparents', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750874223/Sugar_Kisses_vvasvo.jpg', ''),
       ('eatingPage', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750874224/%D7%A0%D7%A9%D7%99%D7%A7%D7%95%D7%AA-%D7%9C%D7%A8%D7%90%D7%A9-%D7%94%D7%A9%D7%A0%D7%943_i2qntf.jpg', ''),
  ('eatingPage', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750874224/chocolate-transfer-21_qbdyht.jpg', ''),
  ('eatingPage', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100457/04%D7%90_yxrrlh.jpg', ''),
  ('Mizmor', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876178/%D7%9E%D7%96%D7%9E%D7%95%D7%A8_%D7%9C%D7%AA%D7%95%D7%93%D7%94_cvvyje.jpg', ''),
  ('Mizmor', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876191/%D7%9E%D7%96%D7%9E%D7%95%D7%A8_%D7%9C%D7%AA%D7%95%D7%93%D7%943_u5dnbu.jpg', ''),
 ('Mizmor', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876195/%D7%9E%D7%96%D7%9E%D7%95%D7%A8_%D7%9C%D7%AA%D7%95%D7%93%D7%945_nuccop.jpg', ''),
  ('Mizmor', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876199/%D7%9E%D7%96%D7%9E%D7%95%D7%A8_%D7%9C%D7%AA%D7%95%D7%93%D7%944_kzruwz.jpg', ''),
  ('Mizmor', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876200/%D7%9E%D7%96%D7%9E%D7%95%D7%A8_%D7%9C%D7%AA%D7%95%D7%93%D7%942_hnx5l5.jpg', ''),
  ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876871/%D7%A7%D7%90%D7%A4%D7%A7%D7%99%D7%99%D7%A7%D7%A1_%D7%A2%D7%92%D7%95%D7%9C%D7%95%D7%AA_%D7%97%D7%9C%D7%90%D7%A7%D7%94_%D7%99%D7%95%D7%A1%D7%A3_%D7%97%D7%99%D7%99%D7%9D_dbuple.jpg', ''),
  ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876866/%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%A2%D7%92%D7%95%D7%9C%D7%95%D7%AA_%D7%A8%D7%97%D7%9C_%D7%91%D7%AA_%D7%9E%D7%A6%D7%95%D7%94-1_h2xafb.jpg', ''),
    ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750876867/%D7%A7%D7%90%D7%A4%D7%A7%D7%99%D7%99%D7%A7%D7%A1_%D7%A2%D7%92%D7%95%D7%9C%D7%95%D7%AA_%D7%97%D7%9C%D7%90%D7%A7%D7%94_%D7%99%D7%95%D7%A1%D7%A3_%D7%97%D7%99%D7%99%D7%9D_omcfts.jpg', ''),
    ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750877289/1%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%91%D7%A8_%D7%9E%D7%A6%D7%95%D7%94_%D7%A2%D7%9E%D7%95%D7%93_2_nolonw.jpg', ''),
    ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750877292/%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%91%D7%A8_%D7%9E%D7%A6%D7%95%D7%94_%D7%A8%D7%95%D7%A2%D7%99_%D7%A2%D7%9E%D7%A8_%D7%A2%D7%9E%D7%95%D7%93_1_xmhyfr.jpg', ''),
 ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750877294/%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%91%D7%A8_%D7%9E%D7%A6%D7%95%D7%94_%D7%93%D7%A0%D7%99%D7%90%D7%9C_%D7%A2%D7%9E%D7%95%D7%93_1_dy246y.jpg', ''),
    ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750877294/%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%91%D7%A8_%D7%9E%D7%A6%D7%95%D7%94_%D7%93%D7%A0%D7%99%D7%90%D7%9C_%D7%A2%D7%9E%D7%95%D7%93_2_fnzxo5.jpg', ''),
       ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750877294/1%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%91%D7%A8_%D7%9E%D7%A6%D7%95%D7%94_%D7%A2%D7%9E%D7%95%D7%93_1_ngentm.jpg', ''),
        ('branding', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750877295/%D7%9E%D7%93%D7%91%D7%A7%D7%95%D7%AA_%D7%91%D7%A8_%D7%9E%D7%A6%D7%95%D7%94_%D7%A8%D7%95%D7%A2%D7%99_%D7%A2%D7%9E%D7%A8_%D7%A2%D7%9E%D7%95%D7%93_2_um0lmy.jpg', ''),
        ('Bircon', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750878194/01%D7%91_g6lvs5.jpg', '');

`;


  // ('stickers', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100458/05%D7%90_bfjhqq.jpg', 'https://res.cloudinary.com/dlbhyj7ec/image/upload/v1750100458/05%D7%91_praqrd.jpg');
    await con.query(sqlCreateInventory)
    await con.query(sqlInsertInventory)
    console.log("inventory table created");


    const sqlCreateUsers = "CREATE TABLE IF NOT EXISTS users (id int AUTO_INCREMENT, email VARCHAR(20) , password VARCHAR(15), role VARCHAR(20),  PRIMARY KEY(id));";
    const sqlInsertUsers = `INSERT INTO users (email, password, role) VALUES ('h548543029@gmail.com', 'h548543029@', 'admin')`

    const sqlCreateShoppingCart = "CREATE TABLE IF NOT EXISTS shoppingCart (id INT AUTO_INCREMENT, user_id INT, item_id INT,category VARCHAR(50), type VARCHAR(30), size VARCHAR(10), quantity INT, price FLOAT, src VARCHAR(255),isPaid BOOLEAN,isPlaced BOOLEAN,FOREIGN KEY (user_id) REFERENCES users(id),FOREIGN KEY (item_id) REFERENCES inventory(id) , PRIMARY KEY(id));";

    await con.query(sqlCreateUsers);
    await con.query(sqlInsertUsers);

    await con.query(sqlCreateShoppingCart);
    console.log("users and shoppingCart tables created");



   // ...existing code...

const sqlCreatePrices = `
CREATE TABLE IF NOT EXISTS prices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(30),
    type VARCHAR(20),
    quantity INT,
    price DECIMAL(4,2),
    size VARCHAR(15),
    style VARCHAR(10)
);
`;

const sqlInsertPrices = `
INSERT INTO prices (category, type, quantity, price, size, style) VALUES

-- הזמנות שחור-לבן (בריסטול קרם חלק / כרומו)
('invitations', 'שחור-לבן', 50, 2.00, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 50, 2.50, '12*17', 'מטאלי'),
('invitations', 'שחור-לבן', 100, 1.80, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 100, 2.00, '12*17', 'מטאלי'),
('invitations', 'שחור-לבן', 150, 1.30, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 150, 1.50, '12*17', 'מטאלי'),
('invitations', 'שחור-לבן', 200, 1.00, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 200, 1.20, '12*17', 'מטאלי'),
('invitations', 'שחור-לבן', 300, 0.70, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 300, 0.90, '12*17', 'מטאלי'),
('invitations', 'שחור-לבן', 400, 0.60, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 400, 0.80, '12*17', 'מטאלי'),
('invitations', 'שחור-לבן', 1000, 0.50, '12*17', 'רגיל'),
('invitations', 'שחור-לבן', 1000, 0.70, '12*17', 'מטאלי'),

-- הזמנות צבע (בריסטול קרם חלק / כרומו)
('invitations', 'צבע', 50, 2.80, '12*17', 'רגיל'),
('invitations', 'צבע', 50, 3.30, '12*17', 'מטאלי'),
('invitations', 'צבע', 100, 2.00, '12*17', 'רגיל'),
('invitations', 'צבע', 100, 2.20, '12*17', 'מטאלי'),
('invitations', 'צבע', 150, 1.50, '12*17', 'רגיל'),
('invitations', 'צבע', 150, 1.70, '12*17', 'מטאלי'),
('invitations', 'צבע', 200, 1.20, '12*17', 'רגיל'),
('invitations', 'צבע', 200, 1.40, '12*17', 'מטאלי'),
('invitations', 'צבע', 300, 0.90, '12*17', 'רגיל'),
('invitations', 'צבע', 300, 1.10, '12*17', 'מטאלי'),
('invitations', 'צבע', 400, 0.80, '12*17', 'רגיל'),
('invitations', 'צבע', 400, 1.00, '12*17', 'מטאלי'),
('invitations', 'צבע', 500, 0.75, '12*17', 'רגיל'),
('invitations', 'צבע', 500, 0.95, '12*17', 'מטאלי'),
('invitations', 'צבע', 700, 0.65, '12*17', 'רגיל'),
('invitations', 'צבע', 700, 0.85, '12*17', 'מטאלי'),
('invitations', 'צבע', 1000, 0.60, '12*17', 'רגיל'),
('invitations', 'צבע', 1000, 0.80, '12*17', 'מטאלי'),

-- בירכונים קטנים 12*17
('Bircon', 'שחור-לבן', 50, 2.10, '12*17', 'רגיל'),
('Bircon', 'שחור-לבן', 100, 1.80, '12*17', 'רגיל'),
('Bircon', 'שחור-לבן', 150, 1.50, '12*17', 'רגיל'),
('Bircon', 'שחור-לבן', 200, 1.30, '12*17', 'רגיל'),

('Bircon', 'צבע', 50, 2.50, '12*17', 'רגיל'),
('Bircon', 'צבע', 100, 2.00, '12*17', 'רגיל'),
('Bircon', 'צבע', 150, 1.70, '12*17', 'רגיל'),
('Bircon', 'צבע', 200, 1.50, '12*17', 'רגיל'),

-- בירכונים גדולים 25*17.5
('Bircon', 'שחור-לבן', 50, 3.00, '25*17.5', 'רגיל'),
('Bircon', 'שחור-לבן', 100, 2.50, '25*17.5', 'רגיל'),
('Bircon', 'שחור-לבן', 150, 2.20, '25*17.5', 'רגיל'),
('Bircon', 'שחור-לבן', 200, 2.00, '25*17.5', 'רגיל'),

('Bircon', 'צבע', 50, 4.00, '25*17.5', 'רגיל'),
('Bircon', 'צבע', 100, 3.00, '25*17.5', 'רגיל'),
('Bircon', 'צבע', 150, 2.50, '25*17.5', 'רגיל'),
('Bircon', 'צבע', 200, 2.00, '25*17.5', 'רגיל'),

('Mizmor', 'כרומו עבה', 1, 2.0, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 10, 2.0, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 20, 2.0, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 30, 2.0, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 40, 2.0, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 50, 2.0, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 1, 5.0, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 10, 5.0, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 20, 5.0, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 30, 5.0, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 40, 5.0, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 50, 5.0, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 1, 3.0, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 10, 3.0, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 20, 3.0, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 30, 3.0, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 40, 3.0, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 50, 3.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 1, 10.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 10, 10.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 20, 10.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 30, 10.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 40, 10.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 50, 10.0, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 51, 1.5, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 100, 1.5, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 200, 1.5, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 51, 3.5, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 100, 3.5, 'A6', 'רגיל'),
('Mizmor', 'מגנט', 200, 3.5, 'A6', 'רגיל'),
('Mizmor', 'כרומו עבה', 51, 2.5, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 100, 2.5, 'A5', 'רגיל'),
('Mizmor', 'כרומו עבה', 200, 2.5, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 51, 7.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 100, 7.0, 'A5', 'רגיל'),
('Mizmor', 'מגנט', 200, 7.0, 'A5', 'רגיל'),
('eatingPage', '', 1, 40, 'A4', 'רגיל'),
('transparents', '', 1, 40, 'A4', 'רגיל'),
('branding', '', 1, 40, 'A4', 'רגיל');


`;

// ('EngagementAnnouncements', 1, 25, 'מטר* 29.7',''),

    await con.query(sqlCreatePrices);
    await con.query(sqlInsertPrices);
    console.log("prices table created");
  }

  catch (err) {
    console.log(err)
  }
  finally {
    con.end()
  }
};

createTables();