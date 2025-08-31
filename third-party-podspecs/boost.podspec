Pod::Spec.new do |s|
  s.name     = "boost"
  s.version  = "1.76.0"
  s.summary  = "Boost C++ Libraries for React Native"
  s.homepage = "https://www.boost.org"
  s.license  = { :type => "Boost Software License" }
  s.authors  = "Boost"
  s.source   = { :http => "https://archives.boost.io/release/1.76.0/source/boost_1_76_0.tar.gz" }

  s.requires_arc = false
  s.source_files        = "boost_1_76_0/boost/**/*.hpp"
  s.public_header_files = "boost_1_76_0/boost/**/*.hpp"
  s.header_mappings_dir = "boost_1_76_0/boost"
  s.preserve_paths      = "boost_1_76_0"
end
