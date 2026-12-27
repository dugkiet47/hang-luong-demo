export const scholarships = [
  { id: 'monash-leadership', country: 'uc', name: 'Monash International Leadership Scholarship', school: 'Monash University', value: '100% học phí toàn khóa', tier: 'full', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 9.0, IELTS từ 7.0, bài luận', extra: 'Cử nhân và thạc sĩ' },
  { id: 'deakin-vc', country: 'uc', name: 'Deakin Vice-Chancellor’s Excellence Scholarship', school: 'Deakin University', value: '50% đến 100% học phí', tier: 'full', deadline: 'Xét quanh năm', terms: 'GPA từ 8.5, IELTS từ 6.5, phỏng vấn', extra: 'Ưu tiên khoa học dữ liệu, điều dưỡng, kinh tế' },
  { id: 'curtin-merit', country: 'uc', name: 'Curtin Merit Scholarship', school: 'Curtin University', value: '25% học phí năm đầu', tier: 'mid', deadline: 'Xét tự động', terms: 'GPA từ 7.5, IELTS 6.0', extra: 'Học tại Perth, khu vực Regional' },

  { id: 'asu-award', country: 'my', name: 'ASU New American University Award', school: 'Arizona State University', value: 'Đến 15.500 USD/năm', tier: 'mid', deadline: 'Tái cấp 4 năm', terms: 'GPA từ 8.0, không bắt buộc SAT', extra: 'Áp dụng cho mọi ngành' },
  { id: 'fit-panther', country: 'my', name: 'FIT Global Panther Merit Scholarship', school: 'Florida Institute of Technology', value: 'Đến 20.000 USD/năm', tier: 'full', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 7.8, IELTS 6.0', extra: 'Ưu tiên hàng không vũ trụ, khoa học máy tính' },
  { id: 'shoreline-grant', country: 'my', name: 'Shoreline Honors & Merit Grant', school: 'Shoreline Community College', value: '1.000 đến 2.000 USD', tier: 'cash', deadline: 'Khi nhập học', terms: 'Hết lớp 11 hoặc 12', extra: 'Lộ trình 2+2 chuyển tiếp năm ba đại học' },

  { id: 'leeds-excellence', country: 'anh', name: 'Leeds International Excellence Scholarship', school: 'University of Leeds', value: '5.000 GBP', tier: 'cash', deadline: 'Theo kỳ nhập học', terms: 'GPA đại học từ 7.8, IELTS 6.5', extra: 'Bậc thạc sĩ: kinh doanh, kỹ thuật, khoa học dữ liệu' },
  { id: 'bournemouth-vc', country: 'anh', name: 'Bournemouth Vice-Chancellor Scholarship', school: 'Bournemouth University', value: '3.500 GBP năm đầu', tier: 'cash', deadline: 'Xét tự động', terms: 'GPA từ 7.5, IELTS 6.0', extra: 'Trừ thẳng vào học phí' },
  { id: 'sheffield-pg', country: 'anh', name: 'Sheffield Postgraduate Scholarship', school: 'University of Sheffield', value: '2.500 GBP', tier: 'cash', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 7.5, IELTS 6.5', extra: 'Thạc sĩ 1 năm' },

  { id: 'fanshawe-entrance', country: 'canada', name: 'Fanshawe Entrance Award', school: 'Fanshawe College', value: '2.000 CAD', tier: 'cash', deadline: 'Xét tự động', terms: 'GPA từ 7.5, IELTS 6.0', extra: 'Trừ vào học phí kỳ đầu' },
  { id: 'seneca-global', country: 'canada', name: 'Seneca Global Achievement Award', school: 'Seneca Polytechnic', value: '3.000 CAD', tier: 'cash', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 8.0, IELTS 6.5', extra: 'Có chương trình Co-op' },
  { id: 'tru-award', country: 'canada', name: 'TRU International Academic Award', school: 'Thompson Rivers University', value: 'Đến 4.000 CAD/năm', tier: 'cash', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 7.5, IELTS 6.5', extra: 'Bậc cử nhân' },

  { id: 'sim-regional', country: 'singapore', name: 'SIM Regional Scholarship', school: 'Singapore Institute of Management', value: '100% học phí cử nhân', tier: 'full', deadline: 'Theo kỳ nhập học', terms: 'GPA lớp 12 từ 8.5, IELTS 6.5, phỏng vấn', extra: 'Bằng Birmingham (Anh) hoặc RMIT (Úc)' },
  { id: 'curtin-sg', country: 'singapore', name: 'Curtin Singapore Academic Excellence', school: 'Curtin Singapore', value: '25% đến 50% học phí kỳ đầu', tier: 'mid', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 8.0, IELTS 6.0', extra: 'Nhận bằng Curtin' },
  { id: 'jcu-merit', country: 'singapore', name: 'JCU Singapore Merit Scholarship', school: 'James Cook University Singapore', value: '100% học phí năm đầu', tier: 'full', deadline: 'Thi tuyển', terms: 'Dự kỳ thi học bổng của trường', extra: 'Kinh doanh, công nghệ thông tin, tâm lý học' },

  { id: 'sunway-chancellor', country: 'malaysia', name: 'Sunway Jeffrey Cheah Entrance Scholarship', school: 'Sunway University', value: '50% đến 100% học phí', tier: 'full', deadline: 'Theo kỳ nhập học', terms: 'GPA từ 8.5, IELTS 6.5', extra: 'Bằng kép Lancaster (Anh)' },
  { id: 'taylors-excellence', country: 'malaysia', name: 'Taylor’s Distinction & Merit Scholarship', school: 'Taylor’s University', value: '50% đến 100% học phí', tier: 'full', deadline: 'Kỳ tháng 4 và tháng 9', terms: 'GPA từ 8.5 và IELTS 6.0. GPA 7.5 đến 8.4 nhận 8.000 đến 15.000 MYR', extra: 'Cử nhân và dự bị, trừ y khoa' },
  { id: 'apu-merit', country: 'malaysia', name: 'APU Merit Scholarship', school: 'Asia Pacific University', value: '10% đến 50% học phí', tier: 'mid', deadline: 'Xét học bạ', terms: 'GPA từ 7.0, không phỏng vấn', extra: 'AI, khoa học dữ liệu, an ninh mạng, game' },
  { id: 'monash-my', country: 'malaysia', name: 'Monash Malaysia High Achiever Award', school: 'Monash University Malaysia', value: '10.000 MYR/năm', tier: 'cash', deadline: 'Xét tự động', terms: 'Xét khi nộp hồ sơ nhập học', extra: 'Có thể chuyển sang cơ sở tại Úc' },
  { id: 'nottingham-my', country: 'malaysia', name: 'Nottingham Malaysia Dean’s Excellence', school: 'University of Nottingham Malaysia', value: '25% đến 50% học phí', tier: 'mid', deadline: 'Theo kỳ nhập học', terms: 'Dự bị và thạc sĩ', extra: 'Kinh doanh, kỹ thuật, tâm lý' },
  { id: 'mis', country: 'malaysia', name: 'Malaysia International Scholarship (MIS)', school: 'Bộ Giáo dục Đại học Malaysia', value: '100% học phí và trợ cấp hằng tháng', tier: 'full', deadline: 'Mở cổng từ tháng 4 hằng năm', terms: 'GPA từ 3.5/4.0, IELTS từ 6.0', extra: 'Bậc thạc sĩ và tiến sĩ' },

  { id: 'smeag-grant', country: 'philippines', name: 'SMEAG IELTS Guarantee', school: 'SMEAG Global Education', value: 'Giảm 20% học phí và ký túc xá', tier: 'mid', deadline: 'Đăng ký sớm', terms: 'Khóa từ 12 tuần', extra: 'Tặng một lần thi IELTS chính thức' },
  { id: 'cia-early', country: 'philippines', name: 'CIA Cebu Early Bird', school: 'CIA Cebu', value: '500 đến 1.000 USD', tier: 'cash', deadline: 'Đăng ký sớm', terms: 'Khóa ESL hoặc IELTS', extra: 'Trừ vào tổng chi phí khóa học' },
  { id: 'bcebu-promo', country: 'philippines', name: 'B’CEBU Campus Promotion', school: 'B’CEBU Academy', value: '200 USD mỗi 4 tuần', tier: 'cash', deadline: 'Theo đợt', terms: 'Khóa Sparta', extra: 'Ký túc xá mới' },
];

export const tiers = [['full', 'Toàn phần hoặc 50% đến 100%'], ['mid', '20% đến 50%'], ['cash', 'Tiền mặt hoặc ưu đãi']];

export const highlights = [
  { title: 'Học bổng mới', items: [
    ['BHMS, Thụy Sĩ', '20.000 CHF', 'Học quản trị khách sạn tại Lucerne, có kỳ thực tập hưởng lương.'],
    ['CATS Cambridge, Anh', 'Đến 70% học phí', 'Chương trình dự bị vào các đại học hàng đầu nước Anh.'],
    ['University of Dundee, Anh', '5.000 GBP/năm', 'Học phí năm đầu sau học bổng từ 10.000 GBP.'],
    ['Deakin và Curtin, Úc', '25% đến 50%', 'Nhóm ngành công nghệ, kỹ thuật và kinh doanh.'],
    ['Murdoch tại Kaplan Singapore', 'Đến 120 triệu đồng', 'Bằng cử nhân của đại học Úc, học tại Singapore.'],
  ] },
  { title: 'Ưu đãi khi nộp qua Hằng Lương', items: [
    ['PSB Academy, Singapore', '40% học phí', 'Suất tuyển sinh 2027 cho hồ sơ nộp qua Hằng Lương.'],
    ['James Cook University Singapore', '100% học phí năm đầu', 'Thi học bổng tại cơ sở Singapore, Hằng Lương hỗ trợ hồ sơ.'],
    ['Sunway và Taylor’s, Malaysia', 'Miễn phí ghi danh', 'Xét học bổng 25% đến 50% theo GPA khi nộp đơn.'],
    ['Luyện phỏng vấn', 'Miễn phí', 'Luyện trả lời phỏng vấn học bổng và visa riêng từng học sinh.'],
  ] },
  { title: 'Hỗ trợ khác', items: [
    ['Phí dịch vụ', 'Miễn phí', 'Với hồ sơ Singapore, Malaysia, Philippines và các trường đối tác tại Úc.'],
    ['Kaplan Singapore', 'Đến 80 triệu đồng', 'Học bổng và hỗ trợ ký túc xá cho sinh viên nộp đơn sớm.'],
    ['Quà khi nhận visa', 'Trị giá 5 triệu đồng', 'Vé máy bay hoặc vali cho du học sinh.'],
    ['Visa thăm thân', 'Hỗ trợ thủ tục', 'Cho phụ huynh sang dự lễ tốt nghiệp hoặc thăm con.'],
  ] },
];

export const guide = {
  groups: [
    ['Xuất sắc, 50% đến 100%', 'Thường cần GPA từ 8.5, IELTS 6.5 đến 7.0, bài luận cá nhân và phỏng vấn với hội đồng trường. Số suất ít, cạnh tranh cao.'],
    ['Vừa sức, 20% đến 50%', 'Hợp với GPA 7.0 đến 8.0. Nhiều trường ở Malaysia, Singapore, Úc xét tự động theo học bạ và trừ thẳng vào học phí.'],
    ['Đầu vào hoặc nộp sớm', 'Mức cố định 1.000 đến 5.000 USD hoặc 2.000 đến 4.000 CAD cho hồ sơ nộp trước hạn 4 đến 6 tháng.'],
  ],
  documents: [
    'Học bạ 2 đến 3 năm gần nhất, hoặc bảng điểm đại học nếu xin thạc sĩ.',
    'Chứng chỉ tiếng Anh (IELTS, PTE, TOEFL). Một số trường cho bổ sung sau hoặc thi bài kiểm tra của trường.',
    'Bài luận mục tiêu học tập và thư giới thiệu, với các suất từ 50% trở lên.',
  ],
  timeline: [
    ['6 đến 9 tháng trước kỳ nhập học', 'Thẩm định hồ sơ, chọn 3 đến 5 trường có suất hợp với GPA.'],
    ['4 đến 6 tháng', 'Nộp hồ sơ xin thư mời kèm đơn xét học bổng đợt sớm.'],
    ['2 đến 3 tháng', 'Luyện phỏng vấn nếu có và hoàn tất thủ tục visa.'],
  ],
  cautions: [
    ['Giảm một năm hay toàn khóa', 'Đọc kỹ điều khoản xem học bổng trừ vào năm nhất hay chia cho cả 3 đến 4 năm.'],
    ['Điều kiện duy trì', 'Một số học bổng toàn khóa yêu cầu giữ điểm trung bình hằng năm mới được gia hạn.'],
    ['Đừng chỉ nhìn suất 100%', 'Với GPA 7.0 đến 8.0, các suất 25% đến 50% dễ đạt hơn nhiều và giảm ngay học phí.'],
    ['Quỹ đóng sớm', 'Nhiều trường đóng quỹ khi hết suất, dù chưa tới hạn chót.'],
  ],
  faq: [
    ['Học lực 7.0 đến 7.5 và chưa có IELTS có xin được học bổng không?', 'Có. Nhiều trường tại Malaysia (APU, Taylor’s, UCSI), Singapore và một số trường tại Úc, Canada có suất 20% đến 35% xét theo học bạ, cho làm bài kiểm tra tiếng Anh đầu vào hoặc bổ sung IELTS sau.'],
    ['Nộp hồ sơ học bổng qua Hằng Lương có mất phí không?', 'Không. Hằng Lương là đại diện tuyển sinh của trường nên thẩm định hồ sơ, góp ý bài luận và luyện phỏng vấn học bổng miễn phí cho học sinh làm hồ sơ tại trung tâm.'],
  ],
  malaysiaTable: [
    ['GPA 7.0 đến 7.9', '10% đến 25%, hoặc 6.000 đến 10.000 MYR', 'APU, INTI, UCSI, Taylor’s'],
    ['GPA 8.0 đến 8.4', '25% đến 50% học phí', 'Taylor’s, Sunway, APU, Nottingham'],
    ['GPA 8.5 trở lên', '50% đến 100% học phí', 'Taylor’s, Sunway, Monash'],
  ],
};
