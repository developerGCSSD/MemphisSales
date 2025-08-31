Pod::Spec.new do |spec|
  spec.name     = 'boost'
  spec.version  = '1.76.0'
  spec.summary  = 'Subset of Boost required by React Native.'
  spec.homepage = 'http://www.boost.org'
  spec.license  = { :type => 'Boost Software License', :file => 'LICENSE' }
  spec.authors  = 'Meta'

  spec.platform = :ios, '12.0'

  spec.source = {
    :http => 'https://archives.boost.io/release/1.76.0/source/boost_1_76_0.tar.bz2',
    :sha256 => 'f0397ba6e982c4450f27bf32a2a83292aba035b827a5623a14636ea583318c41'
  }

  spec.requires_arc = false

  # أهم حاجة هنا إن المسار يودي جوا الـ boost/ مباشرة
  spec.source_files        = 'boost_1_76_0/boost/**/*.hpp'
  spec.public_header_files = 'boost_1_76_0/boost/**/*.hpp'
  spec.header_mappings_dir = 'boost_1_76_0/boost'
  spec.preserve_paths      = 'boost_1_76_0'
end
